<?php
// SMTP Configuration - No authentication required (trusted Docker network)
$config['smtp_server'] = 'mailserver';
$config['smtp_port'] = 25;
$config['smtp_helo_host'] = 'mail.localhost';
$config['smtp_use_tls'] = false;
$config['smtp_use_ssl'] = false;
$config['smtp_verify_peer'] = false;
$config['smtp_verify_peer_name'] = false;

// Enable SMTP authentication using same credentials as IMAP
$config['smtp_auth'] = true;
$config['smtp_server_auth'] = true;
$config['smtp_user'] = '%u';  // Use same username as IMAP
$config['smtp_pass'] = '%p';  // Use same password as IMAP
$config['smtp_auth_type'] = 'LOGIN';

// Disable automatic auth detection
$config['smtp_conn_options'] = array(
    'ssl' => array(
        'verify_peer' => false,
        'verify_peer_name' => false,
        'allow_self_signed' => true,
    )
);
?>
