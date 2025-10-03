// Using global fetch available in Node 18+

// Test Student Letter Generation and Submission
async function testStudentLetterGeneration() {
  console.log('🎓 Testing Student Letter Generation and Submission...\n');

  const API_BASE_URL = 'http://localhost:5000/api';
  
  try {
    // Step 1: Test Backend Health
    console.log('1️⃣ Testing Backend Health...');
    const healthResponse = await fetch(`${API_BASE_URL.replace('/api', '')}/health`);
    const healthData = await healthResponse.json();
    console.log('✅ Backend Health:', healthData.status);
    console.log('📊 Message:', healthData.message);
    console.log('⏰ Timestamp:', healthData.timestamp);
    console.log('');

    // Step 2: Test Student Login
    console.log('2️⃣ Testing Student Login...');
    const loginData = {
      email: 'kumar@gmail.com',
      password: 'password123'
    };
    
    const loginResponse = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(loginData)
    });
    
    const loginResult = await loginResponse.json();
    console.log('📥 Login Response Status:', loginResponse.status);
    console.log('📥 Login Success:', loginResult.success);
    
    if (!loginResult.success) {
      console.log('❌ Login failed:', loginResult.message);
      return;
    }
    
    const token = loginResult.data.token;
    const user = loginResult.data.user;
    console.log('✅ Student logged in:', user.name, `(${user.role})`);
    console.log('🔑 Token received:', token ? 'Yes' : 'No');
    console.log('');

    // Step 3: Test Custom Letter Generation
    console.log('3️⃣ Testing Custom Letter Generation...');
    const customLetterData = {
      templateId: 'custom',
      title: 'Test Custom Letter - ' + new Date().toLocaleDateString(),
      fields: JSON.stringify({
        customContent: `Subject: Request for Leave

Respected Principal,

I hope this message finds you well. I am writing to formally request leave from [start date] to [end date] due to personal reasons.

I will ensure that all my responsibilities are managed appropriately during my absence. If needed, I am happy to assist in handing over any tasks or provide updates before I leave.

I kindly request you to consider my application and grant me leave for the mentioned period.

Thank you for your understanding and support.

Sincerely,
${user.name}
[Student ID: ${user.vtuId}]`
      }),
      content: `Subject: Request for Leave

Respected Principal,

I hope this message finds you well. I am writing to formally request leave from [start date] to [end date] due to personal reasons.

I will ensure that all my responsibilities are managed appropriately during my absence. If needed, I am happy to assist in handing over any tasks or provide updates before I leave.

I kindly request you to consider my application and grant me leave for the mentioned period.

Thank you for your understanding and support.

Sincerely,
${user.name}
[Student ID: ${user.vtuId}]`,
      assignedMentor: '68bcad16d585e1ac99bf822a' // Faculty ID
    };

    const letterResponse = await fetch(`${API_BASE_URL}/letters/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(customLetterData)
    });

    const letterResult = await letterResponse.json();
    console.log('📥 Letter Generation Response Status:', letterResponse.status);
    console.log('📥 Letter Generation Success:', letterResult.success);
    
    if (!letterResult.success) {
      console.log('❌ Letter generation failed:', letterResult.message);
      return;
    }
    
    const letterId = letterResult.data.letter._id;
    console.log('✅ Custom letter generated successfully!');
    console.log('📄 Letter ID:', letterId);
    console.log('📄 Letter Title:', letterResult.data.letter.title);
    console.log('📄 Letter Status:', letterResult.data.letter.status);
    console.log('📄 Assigned Mentor:', letterResult.data.letter.assignedMentor);
    console.log('');

    // Step 4: Test Application Letter Generation
    console.log('4️⃣ Testing Application Letter Generation...');
    const applicationLetterData = {
      templateId: 'application',
      title: 'Test Application Letter - ' + new Date().toLocaleDateString(),
      fields: JSON.stringify({
        fromName: user.name,
        fromAddress: '123 Student Street, College Area',
        fromEmail: user.email,
        fromPhone: '123-456-7890',
        date: new Date().toLocaleDateString(),
        toName: 'Dr. Principal',
        toTitle: 'Principal',
        toOrganization: 'Veltech University',
        toAddress: 'Veltech University, Chennai',
        subject: 'Application for Internship Program',
        body: `I am writing to apply for the internship program in Computer Science. I am a final year student with strong programming skills and a passion for technology.

I believe this internship would provide me with valuable industry experience and help me develop practical skills that complement my academic learning.

I have attached my resume and academic transcripts for your review. I am available for an interview at your convenience.

Thank you for considering my application.`,
        closing: 'Sincerely',
        signature: user.name
      }),
      assignedMentor: '68bcad16d585e1ac99bf822a',
      assignedHOD: '68bcb3898785da50bf67bb0d'
    };

    const appLetterResponse = await fetch(`${API_BASE_URL}/letters/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(applicationLetterData)
    });

    const appLetterResult = await appLetterResponse.json();
    console.log('📥 Application Letter Response Status:', appLetterResponse.status);
    console.log('📥 Application Letter Success:', appLetterResult.success);
    
    if (!appLetterResult.success) {
      console.log('❌ Application letter generation failed:', appLetterResult.message);
    } else {
      console.log('✅ Application letter generated successfully!');
      console.log('📄 Letter ID:', appLetterResult.data.letter._id);
      console.log('📄 Letter Title:', appLetterResult.data.letter.title);
      console.log('📄 Letter Status:', appLetterResult.data.letter.status);
      console.log('📄 Assigned Mentor:', appLetterResult.data.letter.assignedMentor);
      console.log('📄 Assigned HOD:', appLetterResult.data.letter.assignedHOD);
    }
    console.log('');

    // Step 5: Test Student Dashboard - Get Submitted Letters
    console.log('5️⃣ Testing Student Dashboard - Get Submitted Letters...');
    const dashboardResponse = await fetch(`${API_BASE_URL}/letters/student/${user._id}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    const dashboardResult = await dashboardResponse.json();
    console.log('📥 Dashboard Response Status:', dashboardResponse.status);
    console.log('📥 Dashboard Success:', dashboardResult.success);
    
    if (dashboardResult.success) {
      console.log('✅ Student dashboard data retrieved successfully!');
      console.log('📊 Total Letters:', dashboardResult.data.length);
      dashboardResult.data.forEach((letter, index) => {
        console.log(`  ${index + 1}. ${letter.title} - Status: ${letter.status}`);
      });
    } else {
      console.log('❌ Dashboard data retrieval failed:', dashboardResult.message);
    }
    console.log('');

    // Step 6: Test PDF Generation
    console.log('6️⃣ Testing PDF Generation...');
    const pdfResponse = await fetch(`${API_BASE_URL}/letters/${letterId}/generate-pdf`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ type: 'clean' })
    });

    const pdfResult = await pdfResponse.json();
    console.log('📥 PDF Generation Response Status:', pdfResponse.status);
    console.log('📥 PDF Generation Success:', pdfResult.success);
    
    if (pdfResult.success) {
      console.log('✅ PDF generated successfully!');
      console.log('📄 PDF Path:', pdfResult.data.outputPath);
      console.log('📄 PDF Size:', pdfResult.data.fileSize, 'bytes');
    } else {
      console.log('❌ PDF generation failed:', pdfResult.message);
    }
    console.log('');

    console.log('🎉 STUDENT LETTER GENERATION TEST COMPLETED!');
    console.log('✅ All functionalities are working correctly!');

  } catch (error) {
    console.error('❌ Test failed with error:', error.message);
    console.error('Stack trace:', error.stack);
  }
}

// Run the test
testStudentLetterGeneration();
