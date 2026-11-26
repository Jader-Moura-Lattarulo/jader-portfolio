<?php
// Recebe o formulário de contato do portfólio e envia por e-mail.
// Responde sempre em JSON: {"ok":true} ou {"ok":false,"erro":"..."}.

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');

function responder(int $status, array $corpo): void
{
    http_response_code($status);
    echo json_encode($corpo, JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    responder(405, ['ok' => false, 'erro' => 'metodo']);
}

// Campo isca: se veio preenchido, é robô. Finge sucesso e não envia nada.
if (!empty($_POST['site'])) {
    responder(200, ['ok' => true]);
}

function campo(string $nome, int $max): string
{
    $valor = $_POST[$nome] ?? '';
    if (!is_string($valor)) {
        return '';
    }
    $valor = trim($valor);
    return mb_substr($valor, 0, $max, 'UTF-8');
}

// Quebras de linha removidas de nome e e-mail evitam injeção de cabeçalho.
$nome = str_replace(["\r", "\n"], ' ', strip_tags(campo('nome', 120)));
$email = str_replace(["\r", "\n"], '', campo('email', 160));
$mensagem = strip_tags(campo('mensagem', 5000));

if ($nome === '' || $mensagem === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    responder(422, ['ok' => false, 'erro' => 'invalido']);
}

$para = 'jader-dev@orbiteksolutions.com.br';
$assunto = mb_encode_mimeheader('Portfólio: mensagem de ' . $nome, 'UTF-8');
$corpo = "Nome: $nome\nE-mail: $email\n\nMensagem:\n$mensagem\n\n--\nEnviado pelo formulário de jader.orbiteksolutions.com.br";
$cabecalhos = implode("\r\n", [
    'From: Portfolio Jader <noreply@orbiteksolutions.com.br>',
    'Reply-To: ' . $email,
    'Content-Type: text/plain; charset=UTF-8',
    'MIME-Version: 1.0',
]);

if (@mail($para, $assunto, $corpo, $cabecalhos)) {
    responder(200, ['ok' => true]);
}

responder(500, ['ok' => false, 'erro' => 'envio']);
