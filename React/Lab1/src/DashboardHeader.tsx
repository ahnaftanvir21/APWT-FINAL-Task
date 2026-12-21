import './App.css'
interface dashboardHeaderProp{
    title:string,
    tagline:string,
}
export default function DashboardHeader({title,tagline}:dashboardHeaderProp){
    return (
        <>
            <header className="Header">
                <div>
                    <h1 className="HeaderTitle">{title}</h1>
                    <p className="HeaderTagline">{tagline}</p>
                </div>
                <nav className="DashboardNav">
                    <a href="">Home</a>
                    <a href="">Student</a>
                    <a href="">Courses</a>
                    <a href="">About</a>
                </nav>
            </header>
        </>
    )
}