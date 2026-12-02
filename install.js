module.exports = {
  requires: {
    bundle: "ai",
  },
  run: [
    {
      when: "{{platform !== 'darwin' || arch !== 'arm64'}}",
      method: "shell.run",
      params: {
        message: "printf 'Error%s\\n' ': OFEK Kids needs a Mac with Apple Silicon (M1 or later). / OFEK Kids demande un Mac Apple Silicon (M1 ou plus recent).'"
      }
    },
    {
      method: "input",
      params: {
        title: "OFEK Kids — Licences",
        description: "OFEK Kids is free. It installs on your Mac an open video model and its tools, each under its own licence (Apache 2.0, MIT): the full list is in the THIRD_PARTY_NOTICES.md file. The videos are made by an AI, on your Mac: OFEK Kids does not control their content. OFEK Kids is made for children aged 3 to 6, with an adult nearby. Say it is AI when you share a video. By continuing, you accept these licences. — OFEK Kids est gratuit. Il installe sur ton Mac un modèle vidéo ouvert et ses outils, chacun sous sa licence (Apache 2.0, MIT) : la liste complète est dans le fichier THIRD_PARTY_NOTICES.md. Les vidéos sont faites par une IA, sur ton Mac : OFEK Kids ne contrôle pas leur contenu. OFEK Kids est fait pour les enfants de 3 à 6 ans, avec un adulte à côté. Dis que c'est de l'IA quand tu partages une vidéo. En continuant, tu acceptes ces licences."
      }
    },
    {
      method: "shell.run",
      params: {
        message: "mkdir -p app/.ofek/dl && (test -f app/.ofek/dl/ofek-kids.tar.gz || hf download OFEKAPP/OFEK-Kids ofek-kids.tar.gz --local-dir app/.ofek/dl) && tar -xzf app/.ofek/dl/ofek-kids.tar.gz -C app && rm -f app/.ofek/dl/ofek-kids.tar.gz || printf 'Error%s\\n' ': a download failed. Check your Internet connection, then click Install again. / Un telechargement a echoue. Verifie ta connexion Internet, puis clique de nouveau sur Install.'"
      }
    },
    {
      method: "shell.run",
      params: {
        path: "app",
        message: "bash installer.sh"
      }
    },
    {
      method: "notify",
      params: {
        html: "OFEK Kids is installed: click \"Start\" in the left menu. / OFEK Kids est installé : clique sur « Start » dans le menu de gauche."
      }
    }
  ]
}
