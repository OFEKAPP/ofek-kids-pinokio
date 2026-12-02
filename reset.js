module.exports = {
  run: [
    {
      method: "shell.run",
      params: {
        path: "app",
        message: "bash installer.sh reset"
      }
    }
  ]
}
