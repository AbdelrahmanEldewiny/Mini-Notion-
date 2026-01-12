export default function AddHeader(props:{title:string, titleSize:string, iconsize?:string, color?:string, addTask?: () => void}) {
    return (
    <div className="flex flex-row items-center justify-between mb-8 gap-10">
                                    <h2 className={`${props.titleSize} font-semibold ${props.color}`}>{props.title}</h2>
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`${props.iconsize} mt-2 cursor-pointer`} onClick={props.addTask}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                    </svg>
    </div>
    )
}