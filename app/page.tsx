'use client'

import { useState } from "react";

export default function Home() {
  const [user, setUser] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [userData, setUserData] = useState(null)

  async function handleSearch(event) {
    event.preventDefault() // Stop app from refreshing

    if (!user) return; //User clicks search without typing
    console.log(`Searching for Github user ${user}...`)
    
    setLoading(true) //Show the user that the app is searching
    setError('')
    try {
      const response = await fetch(`https://api.github.com/users/${user}`) //.Making a request to Github
      console.log(response)
      if (!response.ok) { // In case we get an error
        throw new Error(response.status === 404 ? 'User Not Found. Try Again' : 'Error fetching user')
      }
      const data = await response.json()
      console.log(data)
      setUserData(data)

    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }

  }
  return (
    <div className="mx-auto p-5 bg-white">
      <div>
        <form className='flex gap-2 mb-4' onSubmit={handleSearch}>
          <input 
            type="text" 
            placeholder="Type Github Username" 
            className="w-full px-3 py-2 border rounded" 
            onChange={(e) => {
              setUser(e.target.value)
              console.log(user)
            } }/>

          <button type='submit' className="px-4 py-2 bg-black text-white rounded">Search</button>
        </form>
      </div>
      {loading && (
        <div className="text-centre">
          Loading...
        </div>
      )}

      {userData && (
      <div className="text-center">
        <img src={userData.avatar_url} alt="Github Profile Picture" className="w-16 h-16 rounded-full mx-auto mb-3"/>
        <h2 className="font-bold text-lg">{userData.login}</h2>
        <a href={`http://github.com/${userData.login}`} className="text-pink-600 text-sm mb-4 hover:text-pink-400">{`@${userData.login}`}</a>
        <p className="text-xl font-extrabold">{`${userData.public_repos} repos | ${userData.followers} Followers`}</p>
      </div>
      )}

      {error && (
        <div className="text-center text-red-600">
          {error}
        </div>
      )}
    </div>
    
  );
}
