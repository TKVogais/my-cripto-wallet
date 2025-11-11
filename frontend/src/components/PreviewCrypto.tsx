import { PreviewCrypto } from "@/interfaces/preview-crypto"
import Image from "next/image"

export const PreviewCryptoAsset = ({ src = "", alt = "", label = "", widthImage = 50, heigthImage = 50 }: PreviewCrypto) => {
    return (
        <div className="flex items-center justify-left gap-3 ml-24">
            <div className="w-10 h-10 flex-shrink-0 overflow-hidden rounded-full">
                <Image
                    width={widthImage}
                    height={50}
                    src={src}
                    alt={alt}
                />
            </div>
            <div className="min-w-0">
                <span className="block text-base font-medium text-gray-800 dark:text-white/90 truncate">
                    {label}
                </span>
            </div>
        </div>
    )
}