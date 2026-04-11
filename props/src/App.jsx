import { Product } from './Product'
import { UserCard } from './UserCard/UserCard'
import './App.css'


function App() {
  const users = [
  { id: 1, name: "Marko", age: 17, city: "Kragujevac", email: "marko@mail.com", online: true },
  { id: 2, name: "Ana", age: 18, city: "Beograd", online: false},
  { id: 3, name: "Jovan", age: 19, city: "Novi Sad", email: "jovan@mail.com", online: true },
  { id: 4, name: "Anel", age: 29, city: "NYC", email: "anel@mail.com" ,online: false},
  { id: 5, name: "Sara", age: 25, city: "Los Angeles", email: "sara@mail.com", online: true },
];



  const userMapped = users.map((user) => {
    return (
      <UserCard
        key={user.id}
        name={user.name}
        age={user.age}
        city={user.city}
        email={user.email}
        isOnline={user.online}
      />
    )
  })
  return (
    <>
      {/* <h1>Props Practice</h1>
      <Product name="Laptop" price={999.99} /> */}
      {/* <UserCard name="Marko" age={17} city="Kragujevac"/>
      <UserCard name="Anna" age={18} city="Kraljevo" email={"anna@gmail.com"}/>
      <UserCard name={"Anel"} age={29} city={"NYC"}/> */}
      {/* 
      <UserCard
        name={users[0].name}
        age={users[0].age}
        city={users[0].city}
      />
      <UserCard
        name={users[1].name}
        age={users[1].age}
        city={users[1].city}
      />

      <UserCard
        name={users[2].name}
        age={users[2].age}
        city={users[2].city}
      /> */}
      {userMapped}

    </>
  )
}

export default App
