
import webpack from 'webpack';
import { buildWebpack } from './config/build/buildWebpack'
import { BuildPaths, BuildMode } from './config/build/types/types';
import path from 'path';


interface EnvVariables {
    mode: BuildMode,
    port: number
}

export default ({ mode, port }: EnvVariables) => {
    const paths: BuildPaths = {
        entry: path.resolve(__dirname, 'src', 'index.tsx'),
        output: path.resolve(__dirname, 'build'),
        html: path.resolve(__dirname, 'publick', 'index.html')
    }
    const config: webpack.Configuration = buildWebpack({
        port: port ?? 3000,
        mode: mode ?? 'development',
        path: paths
    })

    return config
}
