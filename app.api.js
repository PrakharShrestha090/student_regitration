const API_BASE = "http://localhost:8085";

export async function apiSignup(payload) {
  const res = await fetch(`${API_BASE}/api/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Signup failed");
  return data;
}

export async function apiLogin(studentId, password) {
  const res = await fetch(`${API_BASE}/api/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ studentId, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Login failed");
  // Store current user id for session routing (client-side)
  localStorage.setItem("edureg:currentUser", data.user.studentId);
  return data.user;
}

export async function apiGetCourses() {
  const res = await fetch(`${API_BASE}/api/courses`);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Courses failed");
  return data;
}

export async function apiGetStudent(id) {
  const res = await fetch(`${API_BASE}/api/students/${id}`);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "User not found");
  return data;
}

export async function apiUpdateStudent(id, payload) {
  const res = await fetch(`${API_BASE}/api/students/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Update failed");
  return data;
}

export async function apiRegisterCourse(id, code) {
  const res = await fetch(`${API_BASE}/api/students/${id}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Register failed");
  return data;
}

export async function apiDropCourse(id, code) {
  const res = await fetch(`${API_BASE}/api/students/${id}/drop`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Drop failed");
  return data;
}
