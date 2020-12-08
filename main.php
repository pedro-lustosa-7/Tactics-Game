<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8">

    <title>Tactics Card Game</title>

    <script src="https://cdn.jsdelivr.net/npm/melonjs@8.0/dist/melonjs.js"></script>
  </head>
  <body>
    <script>
      me.device.onReady( function () {
        // Identificadores
        var melonScript = document.querySelector( '[src$="melonjs.js"]' ),
            initScript = document.createElement( 'SCRIPT' );

        // Definição do script de iniciação
        initScript.src = 'scripts/init.js';
        initScript.type = 'module';

        // Inserção do script de iniciação
        melonScript.after( initScript );
      } );
    </script>
  </body>
</html>
