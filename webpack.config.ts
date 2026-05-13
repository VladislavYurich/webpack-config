
import webpack from 'webpack';
import { buildWebpack } from './config/build/buildWebpack'
import { BuildPaths, BuildMode, BuildPlatform } from './config/build/types/types';
import path from 'path';


interface EnvVariables {
    mode: BuildMode,
    port: number,
    analyzer?: boolean,
    platform?: BuildPlatform
}

export default ({ mode, port, analyzer, platform }: EnvVariables) => {
    const paths: BuildPaths = {
        entry: path.resolve(__dirname, 'src', 'index.tsx'),
        output: path.resolve(__dirname, 'build'),
        html: path.resolve(__dirname, 'publick', 'index.html'),
        publick: path.resolve(__dirname, 'publick'),
        src: path.resolve(__dirname, 'src')
    }
    const config: webpack.Configuration = buildWebpack({
        port: port ?? 3000,
        mode: mode ?? 'development',
        path: paths,
        analyzer: analyzer,
        platform: platform ?? 'desktop'
    })

    return config
}
