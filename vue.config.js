let path = require('path')
const webpack = require('webpack')
const ThemeColorReplacer = require('webpack-theme-color-replacer')
const { getThemeColors, modifyVars } = require('./src/utils/themeUtil')
const { resolveCss } = require('./src/utils/theme-color-replacer-extend')
const CompressionWebpackPlugin = require('compression-webpack-plugin')

const productionGzipExtensions = ['js', 'css']
const isProd = process.env.NODE_ENV === 'production'
// 添加时间戳，确保每次构建生成不同的版本号
const VERSION = new Date().getTime()

const assetsCDN = {
    externals: {
        vue: 'Vue',
        'vue-router': 'VueRouter',
        vuex: 'Vuex',
        axios: 'axios',
        nprogress: 'NProgress',
        clipboard: 'ClipboardJS',
        '@antv/data-set': 'DataSet',
        'js-cookie': 'Cookies'
    },
    css: [],
    js: [
        '//cdn.jsdelivr.net/npm/vue@2.6.11/dist/vue.min.js',
        '//cdn.jsdelivr.net/npm/vue-router@3.3.4/dist/vue-router.min.js',
        '//cdn.jsdelivr.net/npm/vuex@3.4.0/dist/vuex.min.js',
        '//cdn.jsdelivr.net/npm/axios@0.19.2/dist/axios.min.js',
        '//cdn.jsdelivr.net/npm/nprogress@0.2.0/nprogress.min.js',
        '//cdn.jsdelivr.net/npm/clipboard@2.0.6/dist/clipboard.min.js',
        '//cdn.jsdelivr.net/npm/@antv/data-set@0.11.4/build/data-set.min.js',
        '//cdn.jsdelivr.net/npm/js-cookie@2.2.1/src/js.cookie.min.js'
    ]
}

module.exports = {
    devServer: {
        port: 5055,
    },
    filenameHashing: true,
    pluginOptions: {
        'style-resources-loader': {
            preProcessor: 'less',
            patterns: [path.resolve(__dirname, "./src/theme/theme.less")],
        }
    },
    configureWebpack: config => {
        config.entry.app = ["babel-polyfill", "whatwg-fetch", "./src/main.js"];
        config.performance = {
            hints: false
        };
        // 添加版本号到全局变量
        config.plugins.push(
            new webpack.DefinePlugin({
                'process.env.APP_VERSION': JSON.stringify(VERSION)
            })
        );
        config.plugins.push(
            new ThemeColorReplacer({
                fileName: 'css/theme-colors-[contenthash:8].css',
                matchColors: getThemeColors(),
                injectCss: true,
                resolveCss
            })
        );
        // 忽略 moment.js 的本地化文件
        config.plugins.push(new webpack.IgnorePlugin(/^\.\/locale$/, /moment$/));

        if (isProd) {
            // 开启 gzip 压缩
            config.plugins.push(new CompressionWebpackPlugin({
                algorithm: 'gzip',
                test: new RegExp('\\.(' + productionGzipExtensions.join('|') + ')$'),
                threshold: 10240,
                minRatio: 0.8
            }));

            // 使用 CDN 资源
            config.externals = assetsCDN.externals;

            // **修改输出文件名，增加 contenthash和时间戳版本号**
            config.output = {
                ...config.output,
                filename: `js/[name].[contenthash:8].${VERSION}.js`,
                chunkFilename: `js/[name].[contenthash:8].${VERSION}.js`
            };
        } else {
            config.output = {
                ...config.output,
                filename: 'js/[name].[hash:8].js',
                chunkFilename: 'js/[name].[hash:8].js'
            };
        }
    },
    chainWebpack: config => {
        // 添加html-webpack-plugin版本号变量
        config.plugin('html').tap(args => {
            args[0].version = VERSION;
            return args;
        });

        if (isProd) {
            config.plugin('optimize-css')
                .tap(args => {
                    args[0].cssnanoOptions.preset[1].colormin = false
                    return args
                });

            config.plugin('html')
                .tap(args => {
                    args[0].cdn = assetsCDN
                    return args
                });

            // **修改 CSS 文件的输出文件名，增加 contenthash和版本号**
            config.output.filename(`css/[name].[contenthash:8].${VERSION}.css`);
            config.output.chunkFilename(`css/[name].[contenthash:8].${VERSION}.css`);
        }
    },
    css: {
        loaderOptions: {
            less: {
                lessOptions: {
                    modifyVars: modifyVars(),
                    javascriptEnabled: true
                }
            }
        }
    },
    publicPath: process.env.VUE_APP_PUBLIC_PATH,
    outputDir: 'dist',
    assetsDir: 'static',
    productionSourceMap: false
}