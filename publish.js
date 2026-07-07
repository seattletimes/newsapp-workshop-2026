import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { createReadStream, readFileSync } from 'node:fs';
import { readdir, stat } from 'node:fs/promises';
import { gzip } from 'node:zlib';
import { promisify } from 'node:util';
import { lookup } from 'mime-types';
import path from 'node:path';
import { createRequire } from 'node:module';

const gzipAsync = promisify(gzip);
const require = createRequire(import.meta.url);
const config = require('./project.json');

const GZIPPABLE = new Set(['js', 'html', 'json', 'map', 'css', 'txt', 'csv', 'svg', 'geojson']);
const BATCH_SIZE = 10;
const DEPLOY_TARGET = process.argv[2] || 'stage';

async function getFiles(dir) {
	const entries = await readdir(dir, { withFileTypes: true })
	const files = await Promise.all(entries.map(async (entry) => {
		const fullPath = path.join(dir, entry.name)
		return entry.isDirectory() ? await getFiles(fullPath) : fullPath
	}))

	return files.flat(Infinity);
}

async function deploy() {
	if (DEPLOY_TARGET === 'live' && !config.production) {
		console.error('Project is not marked as live publish in project.json. Aborting live publish.');
		process.exit(1);
	}

	if (!config.s3?.path) {
		console.error('No S3 path defined for this project. Please set "path" in project.json.');
		process.exit(1);
	}

	const s3 = new S3Client({ region: 'us-west-1' });
	const rawFiles = await getFiles('build');
	const files = rawFiles.map((f) => ({
		absolute: f,
		relative: path.relative('build', f).replace(/\\/g, '/')
	}));

	for (let i = 0; i < files.length; i += BATCH_SIZE) {
		const batch = files.slice(i, i + BATCH_SIZE);

		await Promise.all(
			batch.map(async ({ absolute, relative }) => {
				const buffer = readFileSync(absolute);
				const ext = relative.split('.').pop();
				const shouldGzip = GZIPPABLE.has(ext);

				const body = shouldGzip ? await gzipAsync(buffer) : buffer;
				const key = `${config.s3.path}/${relative}`.replace(/^\//, '');

				const isImmutable = relative.startsWith('_app/immutable/');

				const params = {
					Bucket: config.s3[DEPLOY_TARGET].bucket,
					Key: key,
					Body: body,
					ACL: 'private',
					ContentType: lookup(relative) || 'application/octet-stream',
					CacheControl: isImmutable
						? 'public, max-age=31536000, immutable'
						: 'public, max-age=0, must-revalidate',
					...(shouldGzip && { ContentEncoding: 'gzip' })
				};

				await s3.send(new PutObjectCommand(params));

				const savings = shouldGzip ? ` (${buffer.length}B → ${body.length}B gzipped)` : '';
				console.log(`  ✓ ${key}${savings}`);
			})
		);
	}

	// TODO: add story URL
	console.log('\nStory published!');
	if (DEPLOY_TARGET === 'stage' && config.production) {
		console.warn('WARNING: Project is marked as live but you deployed to stage.');
	}
}

deploy();
