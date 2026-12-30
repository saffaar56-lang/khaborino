<?php
header('Content-Type: application/json; charset=utf-8');

$action = $_GET['action'] ?? '';

if ($action === 'prices') {
    // Mock prices for USD, EUR, Gold 18k, Imami Coin
    echo json_encode([
        ["name" => "دلار", "value" => "55,000", "change" => "+1%"],
        ["name" => "یورو", "value" => "60,000", "change" => "-0.5%"],
        ["name" => "طلا ۱۸ عیار", "value" => "3,200,000", "change" => "+2%"],
        ["name" => "سکه امامی", "value" => "35,000,000", "change" => "0%"]
    ]);
} elseif ($action === 'news') {
    // Return mock news data
    echo json_encode([
        ["title" => "اخبار فوری اقتصادی", "source" => "تبانک"],
        ["title" => "خبر اقتصادی مهم", "source" => "يوكنت"],
        ["title" => "آخرین اخبار تکنولوژی", "source" => "زومیت"]
    ]);
} else {
    echo json_encode(["error" => "Invalid action"]);
}
?>
