interface statBadgeProp{
    label:string,
    value:string|number,
}
export default function StatBadge({label,value}:statBadgeProp){
    return (
        <div className="StateBadge">
            <span className="StateBadgeLabel">{label}</span>
            <span className="StateValue">{value}</span>
        </div>
    )
}