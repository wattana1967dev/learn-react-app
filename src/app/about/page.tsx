import UserProfile from "@/components/user-profile"

export default function About() {
    return (
        <div>
            <h1>About Page</h1>
            <UserProfile />
            <p>This is the about page of our application.</p>
            <div>
                <p>About Footer</p>
            </div>
        </div>
    );
}