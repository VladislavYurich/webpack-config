
import webpack from 'webpack';
import { buildWebpack } from './config/build/buildWebpack'
import { BuildPaths, BuildMode } from './config/build/types/types';
import path from 'path';


interface EnvVariables {
    mode: BuildMode,
    port: number,
    analyzer?: boolean
}

export default ({ mode, port, analyzer }: EnvVariables) => {
    const paths: BuildPaths = {
        entry: path.resolve(__dirname, 'src', 'index.tsx'),
        output: path.resolve(__dirname, 'build'),
        html: path.resolve(__dirname, 'publick', 'index.html'),
        src: path.resolve(__dirname, 'src')
    }
    const config: webpack.Configuration = buildWebpack({
        port: port ?? 3000,
        mode: mode ?? 'development',
        path: paths,
        analyzer: analyzer
    })

    return config
}
