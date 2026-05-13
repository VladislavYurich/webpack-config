import { Configuration, DefinePlugin } from "webpack"
import webpack from "webpack"
import HtmlWebpackPlugin from 'html-webpack-plugin'
import MiniCssExtractPlugin from "mini-css-extract-plugin"
import ForkTsCheckerWebpackPlugin from 'fork-ts-checker-webpack-plugin';
import { BundleAnalyzerPlugin } from "webpack-bundle-analyzer"
import { BuildOptions } from "./types/types"
import { platform } from "os"
import ReactRefreshWebpackPlugin from '@pmmmwh/react-refresh-webpack-plugin';
import path from 'path'
import CopyPlugin from "copy-webpack-plugin";

export function buildPlugins({ mode, path: paths, analyzer, platform }: BuildOptions): Configuration['plugins'] {
    const isDev = mode === 'development'
    const isProd = mode === 'production'

    const plugins: Configuration['plugins'] = [
        new HtmlWebpackPlugin({ template: paths.html, favicon: path.resolve(paths.publick, 'favicon.ico') }),
        new DefinePlugin({
            __PLATFORM__: JSON.stringify(platform)
        }),
    ]

    if (isDev) {
        plugins.push(new webpack.ProgressPlugin()),
            // Проверка типов в параллельном процессе
            plugins.push(new ForkTsCheckerWebpackPlugin())
        plugins.push(new ReactRefreshWebpackPlugin())
    }

    if (isProd) {
        plugins.push(new MiniCssExtractPlugin({
            filename: "css/[name].[contenthash:8].css",
            chunkFilename: "css/[name].[contenthash:8].css",
        })),
            plugins.push(new CopyPlugin({
                patterns: [
                    { from: path.resolve(paths.publick, 'locales'), to: path.resolve(paths.output, 'locales') }
                ],
            }),)
    }

    if (analyzer) {
        plugins.push(new BundleAnalyzerPlugin())
    }

    return plugins
}
