export interface BuildPaths {
    entry: string,
    html: string,
    output: string
    src: string,
    publick: string
}

export type BuildMode = "production" | 'development'
export type BuildPlatform = "mobile" | 'desktop'

export interface BuildOptions {
    port: number,
    path: BuildPaths,
    mode: BuildMode,
    analyzer?: boolean,
    platform?: BuildPlatform
}
