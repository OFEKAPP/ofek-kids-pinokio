module.exports = {
  run: [
    {
      method: "shell.run",
      params: {
        message: "git pull"
      }
    },
    {
      method: "shell.run",
      params: {
        message: "mkdir -p app/.ofek/dl && hf download OFEKAPP/OFEK-Kids ofek-kids.tar.gz --local-dir app/.ofek/dl && tar -xzf app/.ofek/dl/ofek-kids.tar.gz -C app && rm -f app/.ofek/dl/ofek-kids.tar.gz || printf 'Error%s\\n' ': a download failed. Check your Internet connection, then click Update again. / Un telechargement a echoue. Verifie ta connexion Internet, puis clique de nouveau sur Update.'"
      }
    },
    {
      method: "shell.run",
      params: {
        path: "app",
        message: "bash installer.sh"
      }
    }
  ]
}
