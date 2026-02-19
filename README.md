### Create a new app with Electron Forge
`npm init electron-app@latest my-new-app -- --template=webpack-typescript`

### FATAL in ubuntu
[102402:0219/174635.734799:FATAL:sandbox/linux/suid/client/setuid_sandbox_host.cc:166] The SUID sandbox helper binary was found, but is not configured correctly. Rather than run without sandboxing I'm aborting now. You need to make sure that /home/appcrunk/Desktop/Project/Python/Personal/key-keeper/node_modules/electron/dist/chrome-sandbox is owned by root and has mode 4755.

**fix**:
```
sudo chown root:root node_modules/electron/dist/chrome-sandbox
sudo chmod 4755 node_modules/electron/dist/chrome-sandbox
```

### Install React to the project:
`npm install --save react react-dom && npm install --save-dev @types/react @types/react-dom`


### Install Tailwinds css
`npm install tailwindcss autoprefixer --save-dev`


### PostCss Loader
`npm install --save-dev postcss-loader `

### Tailwind Post Css Plugin  
`@tailwindcss/postcss`