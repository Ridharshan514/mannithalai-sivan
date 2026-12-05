<?php
/**
 * Pure PHP RFC 6238 TOTP (Time-based One-Time Password) Implementation
 * Compatible with Google Authenticator, Microsoft Authenticator, Apple Passwords, etc.
 * Zero external dependencies.
 */

class TOTP {
    private static $base32Chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

    /**
     * Generate a new cryptographically secure 16-character base32 secret key
     */
    public static function generateSecret(int $length = 16): string {
        $secret = '';
        $max = strlen(self::$base32Chars) - 1;
        for ($i = 0; $i < $length; $i++) {
            $secret .= self::$base32Chars[random_int(0, $max)];
        }
        return $secret;
    }

    /**
     * Verify a 6-digit TOTP code against a secret key
     * Allows a +/- 1 interval (30s before or after) to accommodate client clock drift
     */
    public static function verifyCode(string $secret, string $code, int $discrepancy = 1): bool {
        $currentTime = floor(time() / 30);
        for ($i = -$discrepancy; $i <= $discrepancy; $i++) {
            $calculatedCode = self::getCode($secret, $currentTime + $i);
            if (hash_equals($calculatedCode, str_pad(trim($code), 6, '0', STR_PAD_LEFT))) {
                return true;
            }
        }
        return false;
    }

    /**
     * Calculate 6-digit TOTP code for a specific time slice
     */
    public static function getCode(string $secret, ?int $timeSlice = null): string {
        if ($timeSlice === null) {
            $timeSlice = floor(time() / 30);
        }
        $secretKey = self::base32Decode($secret);
        $time = pack('N*', 0) . pack('N*', $timeSlice);
        $hmac = hash_hmac('sha1', $time, $secretKey, true);
        $offset = ord(substr($hmac, -1)) & 0x0F;
        $hashPart = substr($hmac, $offset, 4);
        $value = unpack('N', $hashPart)[1] & 0x7FFFFFFF;
        $modulo = $value % 1000000;
        return str_pad((string)$modulo, 6, '0', STR_PAD_LEFT);
    }

    /**
     * Get otpauth:// URL for QR code generation
     */
    public static function getOtpAuthUrl(string $user, string $secret, string $issuer = 'Manniththalai Sivan Kovil'): string {
        return 'otpauth://totp/' . rawurlencode($issuer) . ':' . rawurlencode($user) .
               '?secret=' . $secret .
               '&issuer=' . rawurlencode($issuer) .
               '&algorithm=SHA1&digits=6&period=30';
    }

    /**
     * Get QR code image URL encoding the otpauth:// provisioning URI
     */
    public static function getQRCodeUrl(string $user, string $secret, string $issuer = 'Manniththalai Sivan Kovil'): string {
        $otpAuthUrl = self::getOtpAuthUrl($user, $secret, $issuer);
        return 'https://api.qrserver.com/v1/create-qr-code/?size=160x160&ecc=M&data=' . rawurlencode($otpAuthUrl);
    }

    /**
     * Base32 decode helper
     */
    private static function base32Decode(string $secret): string {
        $secret = strtoupper(trim($secret));
        $buffer = 0;
        $bitsLeft = 0;
        $output = '';

        for ($i = 0; $i < strlen($secret); $i++) {
            $char = $secret[$i];
            $val = strpos(self::$base32Chars, $char);
            if ($val === false) continue;

            $buffer = ($buffer << 5) | $val;
            $bitsLeft += 5;

            if ($bitsLeft >= 8) {
                $bitsLeft -= 8;
                $output .= chr(($buffer >> $bitsLeft) & 0xFF);
            }
        }

        return $output;
    }
}
