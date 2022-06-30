<?
  # Inclusões
  require_once( dirname( __FILE__, 2 ) . '/config/main.php' );

  # Definição dos textos da página segundo a língua
  $lang_data = ( function() {
    switch( $_SESSION[ 'lang' ] ):
      case 'en':
        return [ 'title' => 'Tactics – Game' ];
      case 'pt':
        return [ 'title' => 'Tactics – Jogo' ];
    endswitch;
  } )();
?>
<!DOCTYPE html>
<html lang='<?= $_SESSION[ 'lang' ] ?>'>
  <head>
    <!-- Metadados Gerais -->
    <meta charset='utf-8'>
    <meta name='viewport' content='width=device-width, height=device-height, initial-scale=1, maximum-scale=1, user-scalable=no'>

    <title><?= $lang_data[ 'title' ] ?></title>

    <!-- Favicons -->
    <link rel='apple-touch-icon' href='/assets/images/icons/favicons/favicon-256.jpg' type='image/jpeg' sizes='256x256'>
    <link rel='icon' href='/assets/images/icons/favicons/favicon-128.jpg' type='image/jpeg' sizes='128x128'>
    <link rel='icon' href='/assets/images/icons/favicons/favicon-32.jpg' type='image/jpeg' sizes='32x32'>
    <link rel='icon' href='/assets/images/icons/favicons/favicon-16.jpg' type='image/jpeg' sizes='16x16'>

    <!-- Folhas de Estilo -->
    <link href='/styles/presets/fonts/source-sans-pro.css' rel='stylesheet'>
    <link href='styles/tactics-game.css' rel='stylesheet'>

    <!-- Scripts Internos -->
    <script src='scripts/libs/pixi/pixi.js'></script>
    <script src='scripts/tactics-game.js' type='module'></script>

    <!-- Miscelânia -->
    <link rel="prefetch" href="/assets/images/backgrounds/parchment.webp">

    <? require_once( dirname( __FILE__, 2 ) . '/config/actions/track-users.php' ) ?>
  </head>
  <body id='tactics-game'>
    <!-- Jogo -->
    <div class='game-container'>
      <canvas id='game-canvas' class='screen'></canvas>
    </div>

    <!-- Trilha sonora -->
    <?
      # Arranjo de áudios
      $audios_array = [];

      # Caminhos para arquivos de áudios
      $audio_paths = [ 'track' => 'assets/audios/sound-tracks/', 'effect' => 'assets/audios/sound-effects/' ];

      # Itera por caminhos para arquivos de áudios
      foreach( $audio_paths as $type => $path ):
        # Captura arquivos de áudio
        $audio_files = array_filter( scandir( $path ), fn( $file ) => strpos( $file, '.' ) !== 0 );

        # Itera por arquivos de áudio
        foreach( $audio_files as $file ):
          # Define nome do arquivo
          $file_name = pathinfo( $file, PATHINFO_FILENAME );

          # Define endereço do arquivo
          $file_address = $path . $file;

          # Define tipo do arquivo
          $file_type = $type;

          # Define valor comparativo de ordem do arquivo
          $file_order = INF;

          # Para caso nome do arquivo tenha um prefixo numérico
          if( preg_match( '/^\d+-/', $file_name ) ):
            # Redefine ordem do arquivo para a indicada por seu prefixo numérico
            $file_order = ( int ) strstr( $file_name, '-', true );

            # Remove do nome do arquivo seu prefixo numérico
            $file_name = strstr( $file_name, '-' );
          endif;

          # Remove espaços e hífens ao início e fim do nome do arquivo
          $file_name = trim( $file_name, " \n\r\t\v\0-" );

          # Inseri arquivo no arranjo de áudios
          array_push( $audios_array, [ 'name' => $file_name, 'address' => $file_address, 'type' => $file_type, 'order' => $file_order ] );
        endforeach;
      endforeach;

      # Ordena áudios
      usort( $audios_array, fn( $a, $b ) => $a[ 'order' ] > $b[ 'order' ] );

      # Inseri áudios
      foreach( $audios_array as $audio )
        echo "<audio data-name='{$audio[ 'name' ]}' data-type='{$audio[ 'type' ]}' src='{$audio[ 'address' ]}' preload='none'></audio>";
    ?>

    <!-- Barra de notificações -->
    <div id='notice-bar'>
      <span class='text'></span>
    </div>
  </body>
</html>
