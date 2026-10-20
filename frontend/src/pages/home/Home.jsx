import React from 'react'
import Sidebar from '../../components/sidebar/Sidebar'
import MessageContainer from '../../components/messagecontainer/messages/MessageContainer'

const Home = () => {
    return (
        <div className="flex h-screen w-screen overflow-hidden bg-[#111820]">
            <Sidebar />

            <main className="min-w-0 min-h-0 flex-1 overflow-hidden">
                <MessageContainer />
            </main>
        </div>
    )
}

export default Home
