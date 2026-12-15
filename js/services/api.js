export async function getMotivationQuote() {

    try {
        const response = 
        await fetch(
            "https://api.adviceslip.com/advice"

        );
        if (!response.ok) {
            throw new Error(
                "failed to load advice."
            );
        }
        const data = 
        await response.json();

        return data.slip;

    } catch(error) {
        console.error(error);

        throw error;
    }
}