import {useQuery} from '@apollo/client/react/hooks'
import ClientRow from './ClientRow'
import {GET_CLIENTS} from '../queries/clientQueries.jsx'



export default function Clients() {
    const {loading, error, data} = useQuery(GET_CLIENTS)

    if (loading) return <p>Loading...</p>
    if (error) return <p>Error: {error.message}</p>
  return (
    <div>
     {!loading && !error && (
        <table className="table table-striped">
            <thead>
                <tr>    
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                </tr>
            </thead>
            <tbody>
                {data.clients.map((client) => (
                    <ClientRow key={client.id} client={client}/>
                ))}
            </tbody>
        </table>
     )}
    </div>
  )
}
