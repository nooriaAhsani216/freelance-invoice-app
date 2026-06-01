export async function fetchClients() {
  try {
    const response = await fetch(
      "https://randomuser.me/api/?results=5&nat=us"
    );

    if (!response.ok) {
      throw new Error("Failed to fetch users");
    }

    const data = await response.json();

    const clients = data.results.map((user) => {
      return {
        id: user.login.uuid,
        name: user.name.first,
        email: user.email,
        company: "Freelance Inc.",
        notes: "",
      };
    });

    console.log("Clients from API:", clients);
    return clients;
  } catch (error) {
    console.log("Error", error);
    return [];
  }
}


