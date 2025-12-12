// Simulated user database - in real MERN app, this would be MongoDB
let users = [
  {
    id: 1,
    username: "admin",
    email: "admin@example.com",
    password: "admin123", // In real app, this would be hashed
    createdAt: new Date().toISOString()
  }
];

export async function POST(request) {
  try {
    const { username, email, password } = await request.json();
    
    // Check if user already exists
    const existingUser = users.find(user => 
      user.email === email || user.username === username
    );
    
    if (existingUser) {
      return Response.json(
        { error: 'User already exists with this email or username' }, 
        { status: 400 }
      );
    }
    
    // Create new user
    const newUser = {
      id: Date.now(),
      username,
      email,
      password, // In real app, hash this with bcrypt
      createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    
    // Return user without password
    const { password: _, ...userWithoutPassword } = newUser;
    
    return Response.json({
      message: 'User registered successfully',
      user: userWithoutPassword
    }, { status: 201 });
    
  } catch (error) {
    return Response.json(
      { error: 'Registration failed' }, 
      { status: 500 }
    );
  }
}
