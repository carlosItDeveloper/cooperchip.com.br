import { copyFileSync, mkdirSync } from 'node:fs';

const packages = new URL('../node_modules/', import.meta.url);
const output = new URL('../wwwroot/generated/vendor/', import.meta.url);

const assets = [
    ['apexcharts/dist/apexcharts.min.js', 'apexcharts/apexcharts.min.js'],
    ['apexcharts/dist/apexcharts.css', 'apexcharts/apexcharts.css'],
    ['apexcharts/LICENSE.md', 'apexcharts/LICENSE.txt'],
    ['apex-commons/LICENSE.md', 'apexcharts/LICENSE-apex-commons.txt'],
    ['chart.js/dist/chart.umd.min.js', 'chart.js/chart.umd.min.js'],
    ['chart.js/dist/chart.umd.min.js.map', 'chart.js/chart.umd.min.js.map'],
    ['chart.js/LICENSE.md', 'chart.js/LICENSE.txt'],
    ['@kurkle/color/LICENSE', 'chart.js/LICENSE-kurkle-color.txt'],
    ['echarts/dist/echarts.min.js', 'echarts/echarts.min.js'],
    ['echarts/LICENSE', 'echarts/LICENSE.txt'],
    ['echarts/NOTICE', 'echarts/NOTICE.txt'],
    ['zrender/LICENSE', 'echarts/LICENSE-zrender.txt'],
    ['tslib/LICENSE.txt', 'echarts/LICENSE-tslib.txt'],
    ['tslib/CopyrightNotice.txt', 'echarts/NOTICE-tslib.txt'],
    ['tom-select/dist/js/tom-select.complete.min.js', 'tom-select/tom-select.complete.min.js'],
    ['tom-select/dist/js/tom-select.complete.min.js.map', 'tom-select/tom-select.complete.min.js.map'],
    ['tom-select/dist/css/tom-select.min.css', 'tom-select/tom-select.min.css'],
    ['tom-select/dist/css/tom-select.min.css.map', 'tom-select/tom-select.min.css.map'],
    ['tom-select/LICENSE', 'tom-select/LICENSE.txt'],
    ['sweetalert2/dist/sweetalert2.min.js', 'sweetalert2/sweetalert2.min.js'],
    ['sweetalert2/dist/sweetalert2.min.css', 'sweetalert2/sweetalert2.min.css'],
    ['sweetalert2/LICENSE', 'sweetalert2/LICENSE.txt'],
];

for (const [source, relativePath] of assets) {
    const destination = new URL(relativePath, output);
    mkdirSync(new URL('./', destination), { recursive: true });
    copyFileSync(new URL(source, packages), destination);
}
