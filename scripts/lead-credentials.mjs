// Interactive terminal only. Never run in logged CI or transmit output to chat.
import { randomBytes } from 'node:crypto';
import { hashPassword } from '../src/lib/leads/auth.mjs';
if (!process.stdin.isTTY || !process.stdout.isTTY) throw new Error('Run locally in an interactive terminal, not CI');
process.stdout.write('New admin password (16+ characters; hidden): ');
process.stdin.setRawMode(true);process.stdin.resume();process.stdin.setEncoding('utf8');
let password='';
process.stdin.on('data', async input => {
  if (input.includes('\u0003')) { process.stdin.setRawMode(false); process.exit(1); }
  if (input.includes('\r') || input.includes('\n')) {
    process.stdin.setRawMode(false);process.stdin.pause();
    try { console.log('\nLEADS_ADMIN_PASSWORD_HASH=' + await hashPassword(password)); console.log('LEADS_SESSION_SECRET=' + randomBytes(32).toString('hex')); }
    catch { console.error('\nUse a password of 16–256 characters.');process.exitCode=1; }
    password='';
  } else if (input === '\u007f' || input === '\b') password=password.slice(0,-1);
  else password+=input;
});
