const fs = require('fs');

const path = './images/images.json';
const base = name => name.replace(/\.[^.]+$/, '');

const old = fs.existsSync(path)
    ? JSON.parse(fs.readFileSync(path)).images
    : [];
const titles = new Map(old.map(img => [base(img.file), img.title]));

const images = fs.readdirSync('./images')
    .filter(file => /\.(jpe?g|png)$/i.test(file))
    .map(file => ({
        title: titles.get(base(file)) ?? base(file),
        file,
    }));

fs.writeFileSync(path, JSON.stringify({ images }, null, 4));
