<?
  # Inclusões
  require_once( '../config/main.php' );
?>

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

    <!-- Scripts Internos -->
    <script src='scripts/libs/pixi/pixi.js'></script>
    <script src='scripts/tactics.js' type='module'></script>

    <? if( !DEVELOPMENT_ENV ): ?>

    <!-- Google Analytics - Global Site Tag -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-KLLDJK2T1X"></script>
    <script>
      window.dataLayer = window.dataLayer || [];

      function gtag() { dataLayer.push( arguments ) }

      gtag( 'js', new Date() );
      gtag( 'config', 'G-KLLDJK2T1X' );
    </script>

    <?
      # Registra usuários que acessaram site
      ( function () {
        # Não executa função caso não haja um nome de usuário
        if( empty( $_SERVER[ 'PHP_AUTH_USER' ] ) ) return;

        # Data atual
        $current_date = date( 'd/m/Y H:i' );

        # Nome do usuário
        $user_name = $_SERVER[ 'PHP_AUTH_USER' ];

        # IP padrão do usuário
        $user_ip = $_SERVER[ 'REMOTE_ADDR' ];

        # Eventual IP do usuário via proxy
        $proxy_ip = $_SERVER[ 'HTTP_CLIENT_IP' ] ?? $_SERVER[ 'HTTP_X_FORWARDED_FOR' ] ?? 'Nenhum';

        # Arquivo de logs
        $log_file = dirname( __FILE__ ) . '/users-log.txt';

        # Texto a inserir no arquivo
        $log_text = "Usuário: $user_name\n  IP: $user_ip ( Proxy: $proxy_ip )\n  Data: $current_date\n\n";

        # Inseri texto no arquivo
        file_put_contents( $log_file, $log_text, FILE_APPEND );
      } )();
    ?>

    <? endif ?>
  </head>
  <body id="tactics">
    <!-- Jogo -->
    <div class="game-container">
      <canvas id="game-canvas" class="screen"></canvas>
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
    <div id="notice-bar">
      <span class="text"></span>
    </div>
  </body>
</html>
