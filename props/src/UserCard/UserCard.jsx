export const UserCard = ({ name, age, city, email }) => {
    return (
        <>
            <>
                <h2>{name}</h2>
                <p>Age: {age}</p>
                <p>City: {city}</p>
                {
                    email ? email : "No email provided"
                }
            </>
        </>
    )
}
