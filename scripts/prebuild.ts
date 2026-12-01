import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { ulid } from 'ulid';

const POSTS_DIR = path.resolve('posts');
const DIST_DIR = path.resolve('public/data/');

function prebuild(): void {
  const filePaths = fs
    .readdirSync(POSTS_DIR, {
      recursive: true,
      encoding: 'utf-8'
    })
    .filter((fileName) => fileName.endsWith('.md'));

  for (const filePath of filePaths) {
    const fullPath = path.join(POSTS_DIR, filePath);
    let rawContent = fs.readFileSync(fullPath, 'utf-8');
    const { data } = matter(rawContent);

    if (!data.id) {
      const newId = ulid().toLowerCase();
      data.id = newId;

      rawContent = matter.stringify(rawContent, data);
      fs.writeFileSync(fullPath, rawContent, 'utf-8');
    }

    fs.mkdirSync(DIST_DIR, { recursive: true });
    fs.writeFileSync(`${DIST_DIR}/${data.id}.md`, rawContent, 'utf-8');
  }
}

prebuild();
