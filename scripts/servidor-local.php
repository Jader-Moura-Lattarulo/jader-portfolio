<?php
// Roteador para testar o export localmente com o servidor embutido do PHP:
//   php -S localhost:8090 -t out scripts/servidor-local.php
//
// O servidor embutido ignora o cabeçalho Range, então o Chrome não consegue
// avançar nos vídeos e às vezes trava o carregamento. Aqui os vídeos são
// servidos em partes (206 Partial Content), como o Apache faz em produção.
// Tudo o que não é vídeo segue para o servidor embutido (return false).
// Este arquivo não vai para o deploy.

$caminho = urldecode(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) ?? '/');
$raiz = realpath($_SERVER['DOCUMENT_ROOT']);
$arquivo = realpath($raiz . $caminho);

$tipos = ['mp4' => 'video/mp4', 'webm' => 'video/webm'];
$ext = strtolower(pathinfo($caminho, PATHINFO_EXTENSION));

if (!isset($tipos[$ext]) || $arquivo === false || !str_starts_with($arquivo, $raiz) || !is_file($arquivo)) {
    return false;
}

$tamanho = filesize($arquivo);
$inicio = 0;
$fim = $tamanho - 1;

header('Content-Type: ' . $tipos[$ext]);
header('Accept-Ranges: bytes');

if (isset($_SERVER['HTTP_RANGE']) && preg_match('/^bytes=(\d*)-(\d*)$/', $_SERVER['HTTP_RANGE'], $m)) {
    if ($m[1] === '' && $m[2] !== '') {
        // "bytes=-500": últimos 500 bytes
        $inicio = max(0, $tamanho - (int) $m[2]);
    } else {
        $inicio = (int) $m[1];
        // Sem fim definido, entrega no máximo 1 MB por vez: o servidor embutido
        // atende uma requisição por vez, e um vídeo inteiro travaria o resto.
        $fim = $m[2] !== '' ? min((int) $m[2], $tamanho - 1) : min($inicio + 1048575, $tamanho - 1);
    }
    if ($inicio > $fim || $inicio >= $tamanho) {
        http_response_code(416);
        header("Content-Range: bytes */$tamanho");
        return true;
    }
    http_response_code(206);
    header("Content-Range: bytes $inicio-$fim/$tamanho");
}

$quantidade = $fim - $inicio + 1;
header('Content-Length: ' . $quantidade);

if ($_SERVER['REQUEST_METHOD'] === 'HEAD') {
    return true;
}

$fp = fopen($arquivo, 'rb');
fseek($fp, $inicio);
while ($quantidade > 0 && !feof($fp)) {
    $bloco = fread($fp, min(65536, $quantidade));
    echo $bloco;
    $quantidade -= strlen($bloco);
    flush();
}
fclose($fp);
return true;
