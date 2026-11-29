import LibraryButton from "./LibraryButton";

function LibraryMain() {
    const [count, setCount] = useState(0);

    function incrementNumber() {
        count= count +1;
        console.log("this is incremented value", count);
    }

    return (
        <div>
            <main>
                <h2>
                    Welcome to the Library Management System
                    <LibraryButton buttonLabel="increment" buttonAction={incrementNumber} />
                    <div>increment value is {count}</div>
                </h2>
            </main>
        </div>
    )
}

export default LibraryMain
