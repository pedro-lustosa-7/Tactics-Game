<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <!-- Dados Gerais -->
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, height=device-height, initial-scale=1, maximum-scale=1, user-scalable=no">

    <title>Tactics Card Game</title>

    <!-- Favicons -->
    <link rel="apple-touch-icon" href="../assets/images/icons/favicons/favicon-256.jpg" type="image/jpeg" sizes="256x256">
    <link rel="icon" href="../assets/images/icons/favicons/favicon-128.jpg" type="image/jpeg" sizes="128x128">
    <link rel="icon" href="../assets/images/icons/favicons/favicon-32.jpg" type="image/jpeg" sizes="32x32">
    <link rel="icon" href="../assets/images/icons/favicons/favicon-16.jpg" type="image/jpeg" sizes="16x16">

    <!-- Folhas de Estilo -->
    <link href="styles/tactics.css" rel="stylesheet">
    <link href="styles/fonts.css" rel="stylesheet">

    <!-- Scripts -->
    <script src='scripts/libs/pixi/pixi.js'></script>
    <script src='scripts/tactics.js' type='module'></script>
  </head>
  <body id="tactics">

    <!-- Jogo -->
    <div class="game-container">
      <canvas id="game-canvas" class="screen"></canvas>
    </div>

    <!-- Trilha sonora -->
    <?
      # Identificadores

      ## Caminho para arquivos de áudios
      $audio_path = [ 'tracks' => 'assets/audios/sound-tracks/', 'effects' => 'assets/audios/sound-effects/' ];

      ## Sons de efeito
      $audio_effects = [
        [ 'name' => $audio_path['effects'] . 'click-next.mp3' ],
        [ 'name' => $audio_path['effects'] . 'click-previous.mp3' ],
        [ 'name' => $audio_path['effects'] . 'click-deny.mp3' ]
      ];

      ## Músicas
      $audio_tracks = [
        [ 'name' => $audio_path['tracks'] . 'the-sea-captain-and-the-mermaid.mp3', 'order' => -1 ]
      ];

      # Mescla tipos de áudios
      $audio_array = array_merge( $audio_tracks, $audio_effects );

      # Define ordem dos áudios
      usort( $audio_array, fn( $a, $b ) => ( $a['order'] ?? 0 ) > ( $b['order'] ?? 0 ) );

      # Inseri áudios
      foreach( $audio_array as $audio_info ):
        # Captura caminho do áudio
        $audio = $audio_info['name'];

        # Define tipo do áudio
        $type = in_array( $audio_info, $audio_tracks ) ? 'track' : 'effect';

        # Inseri áudio
        echo "<audio data-name='". pathinfo( $audio, PATHINFO_FILENAME ) . "' data-type='$type' src='$audio' preload='none'></audio>";
      endforeach;
    ?>
  </body>
</html>
