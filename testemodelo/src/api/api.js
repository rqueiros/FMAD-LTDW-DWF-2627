export async function get(apiBaseUrl, endpoint) {
  try {
    const response = await fetch(`${apiBaseUrl}/${endpoint}`);
    return await handleResponse(response);
  } catch (error) {
    console.error(`Error fetching ${endpoint}:`, error);
    throw error;
  }
}

export async function post(apiBaseUrl, endpoint, data) {
  try {
    const response = await fetch(`${apiBaseUrl}/${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    return await handleResponse(response);
  } catch (error) {
    console.error(`Error posting to ${endpoint}:`, error);
    throw error;
  }
}

export async function put(apiBaseUrl, endpoint, data) {
  try {
    const response = await fetch(`${apiBaseUrl}/${endpoint}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    return await handleResponse(response);
  } catch (error) {
    console.error(`Error updating ${endpoint}:`, error);
    throw error;
  }
}

export async function patch(apiBaseUrl, endpoint, data) {
  try {
    const response = await fetch(`${apiBaseUrl}/${endpoint}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    return await handleResponse(response);
  } catch (error) {
    console.error(`Error patching ${endpoint}:`, error);
    throw error;
  }
}

export async function del(apiBaseUrl, endpoint) {
  try {
    const response = await fetch(`${apiBaseUrl}/${endpoint}`, {
      method: "DELETE",
    });
    return await handleResponse(response);
  } catch (error) {
    console.error(`Error deleting ${endpoint}:`, error);
    throw error;
  }
}

async function handleResponse(response) {
  if (!response.ok) {
    const errorMessage = await response.text();
    throw new Error(
      `API request failed with status ${response.status}: ${errorMessage}`
    );
  }

  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

