!!!!STILL IN PRODUCTION DO NOT USE!!!
# Seattle Times News App Template

## Intro
Welcome! This is the Seattle Times News App template for building embeddable interactives (standalone newsapps TK). It is built with SvelteKit, a web development framework that allows developers to create and use reusable building blocks called components. 

## Installation
```
npm install -g seattletimes/create-newsapp
```

## How to use
### Getting started
Navigate to directory where your projects live, then:
```
create-newsapp
```

### Single v. multi embeds
#### Single
Go to town on `+page.svelte`

#### Multiple embeds & routing
TKTKTKTKTKKTKT how to use SvelteKit's routing system to add multiple interactive features to your Wordpress story. 

### Publish a project
To push to stage:
```
npm run pub:stage
```

To publish live:
```
npm run pub:live
```

### Embedding in Wordpress 
TKTKTKTKKTKTKT

## Configuring your computer
Not all of these things are directly applicable to the news app template, but are all useful developer tools. 

### Terminal
1. [Install iTerm2](https://iterm2.com/) — easier-to-use terminal <mark>(may need IT admin password)</mark>
2. [Install Oh My Zsh](https://ohmyz.sh/#install) — nice wrapper for zsh 

### System setup 
1. Get sudo access. <mark>Needs IT admin password.</mark>
   ```
   su - administrator
   sudo dseditgroup -o edit -a YOURUSERNAME -t user admin
   exit
   ```
4. Install [Homebrew](https://brew.sh/)
   ```
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```
6. Take ownership of `usr/local/` directories
   ```
   sudo chown -R $(whoami) /usr/local/Cellar /usr/local/Frameworks /usr/local/Homebrew /usr/local/bin /usr/local/etc /usr/local/include /usr/local/lib /usr/local/opt /usr/local/sbin /usr/local/share /usr/local/share/doc /usr/local/share/man /usr/local/share/man/man1 /usr/local/var/homebrew/linked /usr/local/var/homebrew/locks
   ```
7. Get write access to `usr/local/` directories
   ```
   chmod u+w /usr/local/Cellar /usr/local/Frameworks /usr/local/Homebrew /usr/local/bin /usr/local/etc /usr/local/include /usr/local/lib /usr/local/opt /usr/local/sbin /usr/local/share /usr/local/share/doc /usr/local/share/man /usr/local/share/man/man1 /usr/local/var/homebrew/linked /usr/local/var/homebrew/locks
   ```
8. Take ownership of application cache directory — replace USER with your own username
   ```
   sudo chown -R $(whoami) /usr/local/var/cache
   ```

### Node
1. [Install nvm (Node Version Manager)](https://github.com/nvm-sh/nvm#installing-and-updating)
2. Install node:
   ```
   nvm install node
   ```

### Git
Git is a version control system for tracking all the changes you make to code. 
1. Check to see if you have git installed
   ```
   git --version
   ```
2. If you don't have git installed, install git (note: you'll have to have successfully completed `System setup` above to run this).
   ```
   brew install git
   ```
3. Configure your identity
   ```
   git config --global user.name "Your Name"
   git config --global user.email "you@example.com"
   ```
4. [Configure GitHub with SSH](https://docs.github.com/en/authentication/connecting-to-github-with-ssh)
5. Install GitHub CLI (allows you to interface with GitHub from the command line
   ```
   brew install gh
   ```
6. Login to GitHub from terminal:
   ```
   gh auth login
   ```
   - Where do you use Github? *Github.com (press enter)*
   - What is your preferred protocol for Git operations on this host? *SSH*
   - Upload your SSH public key to your GitHub account? *YOUR SSH KEY (press enter)*
   - Title for your SSH Key: *Github CLI (press enter)*
   - Login with web browser

### AWS
You'll need access to Seattle Times AWS console to publish projects. Please contact Frank Mina to retrieve your access keys. 

To configure AWS:
```
aws configure
```
Input your access key and secret access key. Use `us-west-2` for default region.

### Other applications <mark>(needs IT admin password)</mark>
1. [VSCode](https://code.visualstudio.com/) 
   - Open VSCode
   - Press `Cmd+Shift+P` to open commands
   - Type `shell command` and select "Install 'code' command in PATH"
   - Now, you can open any project directory by navigating to it in Terminal and typing `code .`
3. [Docker](https://www.docker.com/get-started/) — Docker lets you run an app in a consistent environment regardless of your computer's setup. Needed for Maputnik. 
   



