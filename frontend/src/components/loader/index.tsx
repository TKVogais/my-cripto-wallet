interface propsLoader {
    sizeClassName: string
}

export const Loader = ({ sizeClassName = "w-40 h-40 " }: propsLoader) => {
    return (
        <div className={`${sizeClassName} flex items-center justify-center`}>
            <div className="w-8 h-8 border-4 border-t-transparent border-blue-600 rounded-full animate-spin"></div>
        </div>
    )
}