const HtmlWebpackPlugin = require('html-webpack-plugin')
const ModuleFederationPlugin = require('webpack/lib/container/ModuleFederationPlugin')

module.exports = {
    mode: 'development',
    devServer: {
        port: 8082,
        // static: './dist',
    },
    plugins: [
        new ModuleFederationPlugin({
            name: 'cart',
            filename: 'remoteEntry.js',
            exposes: {
                './CartShow': './src/bootstrap',
            },
            shared: {
                faker: {
                    singleton: true // To Prevent multiple loading of the package in browser in case of different versioning in diffrent parts
                }
            }
        }),
        new HtmlWebpackPlugin({
            template: './public/index.html',
        })
    ]
}