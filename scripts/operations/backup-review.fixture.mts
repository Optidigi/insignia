import { digest, text } from './backup-files.mts';

const mode = text(process.argv[2]),
  path = text(process.argv[3]);
if (mode === 'digest') {
  const before = process.resourceUsage().maxRSS,
    hash = digest(path),
    peak = process.resourceUsage().maxRSS;
  console.log(JSON.stringify({ hash, peakIncreaseKiB: peak - before }));
} else throw new Error('Unknown backup review fixture');
