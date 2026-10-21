import React from 'react'
import Sidebar from '../../components/sidebar/Sidebar'
import MessageContainer from '../../components/messagecontainer/messages/MessageContainer'

const Home = () => {
    return (
        <div className="fixed inset-0 flex overflow-hidden bg-[#111820]">
            <Sidebar />

            <main className="h-full min-w-0 min-h-0 flex-1 overflow-hidden">
                <MessageContainer />
            </main>
        </div>
    )
}

export default Home
