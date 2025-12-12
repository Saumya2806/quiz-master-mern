// Simulated user database
let users = [
  {
    id: 1,
    username: "admin",
    email: "admin@example.com",
    password: "admin123",
    createdAt: new Date().toISOString()
  }
];

export async function POST(request) {
  try {
    const { email, password } = await request.json();
    
    // Find user by email
    const user = users.find(u => u.email === email);
    
    if (!user) {
      return Response.json(
        { error: 'Invalid email or password' }, 
        { status: 401 }
      );
    }
    
    // Check password (in real app, use bcrypt.compare)
    if (user.password !== password) {
      return Response.json(
        { error: 'Invalid email or password' }, 
        { status: 401 }
      );
    }
    
    // Return user without password
    const { password: _, ...userWithoutPassword } = user;
    
    return Response.json({
      message: 'Login successful',
      user: userWithoutPassword
    });
    
  } catch (error) {
    return Response.json(
      { error: 'Login failed' }, 
      { status: 500 }
    );
  }
}
