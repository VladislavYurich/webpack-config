import { BuildOptions } from "../types/types"
import { removeDataTestingIdPlugin } from "./removeDataTestingIdPlugin"

export function buildBabelLocader(options: BuildOptions) {
    const isDev = options.mode === 'development'

    const plugins = []

    if (!isDev) {
        plugins.push([
            removeDataTestingIdPlugin,
            {
                props: ['data-testid']
            }
        ])
    }

    return {
        test: /\.tsx?$/,
        exclude: /node_modules/,
        use: {
            loader: "babel-loader",
            options: {
                presets: ['@babel/preset-env', "@babel/preset-typescript", ["@babel/preset-react", {
                    "runtime": isDev ? "automatic" : 'classic'
                }]],
                plugins: plugins.length ? plugins : undefined
            }
        }
    }
}
