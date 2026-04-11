export const UserCard = ({ name, age, city, email, isOnline }) => {
    return (
        <>
            <>
                <h2>{name}</h2>
                <p>Age: {age}</p>
                <p>City: {city}</p>
                    {isOnline ? (
                        <>
                            <p>Email: {email}</p>
                            <p>Online</p>
                        </>
                    ) : (
                        <p>Offline</p>
                    )}
            </>
        </>
    )
}