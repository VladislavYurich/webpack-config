import webpack from 'webpack';
import { buildDevServer } from './builDevServer';
import { buildLoaders } from './buildLoaders';
import { buildPlugins } from './buildPlugins';
import { buildResolver } from './buildResolver';
import { BuildOptions } from './types/types';

export function buildWebpack(options: BuildOptions): webpack.Configuration {
    const { mode, port, path } = options
    const isDev = mode === 'development'

    return {
        mode: mode ?? 'development',
        entry: path.entry,
        output: {
            path: path.output,
            filename: '[name].[contenthash].bundle.js',
            clean: true
        },
        plugins: buildPlugins(options),
        module: {
            rules: buildLoaders(options)
        },
        resolve: buildResolver(options),
        devtool: isDev ? 'inline-source-map' : 'source-map',
        devServer: isDev ? buildDevServer(options) : undefined

    }


}
