module.exports = {
  daemon: true,
  run: [
    {
      method: "shell.run",
      params: {
        venv: "moteur/venv",
        path: "app",
        message: [
          "python ofek_kids.py {{port}}"
        ],
        on: [{
          event: "/(http:\\/\\/[0-9.:]+)/",
          done: true
        }]
      }
    },
    {
      method: "local.set",
      params: {
        url: "{{input.event[1]}}"
      }
    }
  ]
}
