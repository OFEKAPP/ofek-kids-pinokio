module.exports = {
  requires: {
    bundle: "ai",
  },
  run: [
    {
      when: "{{platform !== 'darwin' || arch !== 'arm64'}}",
      method: "shell.run",
      params: {
        message: "printf 'Error%s\\n' ': OFEKIDS needs a Mac with Apple Silicon (M1 or later). / OFEKIDS demande un Mac Apple Silicon (M1 ou plus recent).'"
      }
    },
    {
      method: "input",
      params: {
        title: "OFEKIDS — Licences",
        description: "OFEKIDS is free. It installs on your Mac: LTX-2.5 by Lightricks (LTX-2 Community License), Gemma 4 by Google (Apache 2.0), Gemma 3 by Google (Gemma Terms of Use), Demucs (MIT) and style LoRAs (puppets and felt by vrgamedevgirl, 3D animation by SOLRICKS); the full list is in the THIRD_PARTY_NOTICES.md file. It needs about 55 GB of free disk space. The videos are made by an AI, on your Mac: OFEKIDS does not control their content. OFEKIDS is made for children aged 3 to 6, always with an adult nearby, and not for long. Say it is AI when you share a video. By continuing, you accept these licences. — OFEKIDS est gratuit. Il installe sur ton Mac : LTX-2.5 de Lightricks (LTX-2 Community License), Gemma 4 de Google (Apache 2.0), Gemma 3 de Google (Gemma Terms of Use), Demucs (MIT) et des LoRAs de style (marionnettes et feutrine de vrgamedevgirl, animation 3D de SOLRICKS) ; la liste complète est dans le fichier THIRD_PARTY_NOTICES.md. Il faut environ 55 Go libres sur le disque. Les vidéos sont faites par une IA, sur ton Mac : OFEKIDS ne contrôle pas leur contenu. OFEKIDS est fait pour les enfants de 3 à 6 ans, toujours avec un adulte à côté, et pas longtemps. Dis que c'est de l'IA quand tu partages une vidéo. En continuant, tu acceptes ces licences."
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
        html: "OFEKIDS is installed: click \"Start\" in the left menu. / OFEKIDS est installé : clique sur « Start » dans le menu de gauche."
      }
    }
  ]
}
