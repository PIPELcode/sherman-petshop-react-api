import { AccessContainerSection, AccessForms, AccessRouteTitle } from './AccessStyles'
import Login from './AcessForm/Login/Login'
import Register from './AcessForm/Register/Register'

const Access = () => {
    return (
        <AccessContainerSection>
            <AccessRouteTitle>
                <h1>ACCEDER</h1>
            </AccessRouteTitle>
            <AccessForms>
                <Register/>
                <Login/>
            </AccessForms>
        </AccessContainerSection>
    )
}

export default Access