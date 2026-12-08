import { ChipProps, UnderLineTextProps } from "./types"

export const UnderLineText = ({text,className}:UnderLineTextProps) =>{
    return(
        <h2 className={`${className && className} text-2xl md:text-3xl font-bold mb-10 text-center md:text-left underline decoration-sky-500 underline-offset-8`}>
        {text}
      </h2>
    )
}

export const Divider = () =>{
  return(
      <div aria-hidden className="mx-auto h-px w-full max-w-6xl bg-gradient-to-r from-transparent via-line to-transparent"></div>
  )
}

export const CustomChip = ({label}:ChipProps) =>{
  return(
  <div className="cursor-default select-none rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-[12px] font-medium text-ink backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:text-brand hover:shadow-[0_6px_20px_-8px_rgb(var(--brand)/0.6)] md:px-4">{label}</div>
  )
}