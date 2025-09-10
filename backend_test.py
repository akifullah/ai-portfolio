#!/usr/bin/env python3
"""
Backend API Testing for Portfolio Website
Tests the health check, stats, and contact form endpoints
"""

import requests
import json
import sys
from datetime import datetime

# Get the base URL from environment
# Note: Using localhost due to external API routing issues
BASE_URL = "http://localhost:3000"
API_BASE = f"{BASE_URL}/api"

def test_health_endpoint():
    """Test the health check endpoint"""
    print("\n=== Testing Health Check Endpoint ===")
    
    try:
        response = requests.get(f"{API_BASE}/health", timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 200:
            data = response.json()
            required_fields = ['status', 'timestamp', 'message']
            
            # Check if all required fields are present
            missing_fields = [field for field in required_fields if field not in data]
            if missing_fields:
                print(f"❌ FAIL: Missing required fields: {missing_fields}")
                return False
                
            # Check if status is 'healthy'
            if data.get('status') != 'healthy':
                print(f"❌ FAIL: Expected status 'healthy', got '{data.get('status')}'")
                return False
                
            print("✅ PASS: Health check endpoint working correctly")
            return True
        else:
            print(f"❌ FAIL: Expected status code 200, got {response.status_code}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"❌ FAIL: Request failed with error: {e}")
        return False
    except json.JSONDecodeError as e:
        print(f"❌ FAIL: Invalid JSON response: {e}")
        return False

def test_stats_endpoint():
    """Test the portfolio stats endpoint"""
    print("\n=== Testing Portfolio Stats Endpoint ===")
    
    try:
        response = requests.get(f"{API_BASE}/stats", timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 200:
            data = response.json()
            expected_fields = ['projects', 'skills', 'experience', 'location']
            
            # Check if all expected fields are present
            missing_fields = [field for field in expected_fields if field not in data]
            if missing_fields:
                print(f"❌ FAIL: Missing expected fields: {missing_fields}")
                return False
                
            # Validate data types and values
            if not isinstance(data.get('projects'), int) or data.get('projects') <= 0:
                print(f"❌ FAIL: Projects should be a positive integer, got {data.get('projects')}")
                return False
                
            if not isinstance(data.get('skills'), int) or data.get('skills') <= 0:
                print(f"❌ FAIL: Skills should be a positive integer, got {data.get('skills')}")
                return False
                
            print("✅ PASS: Stats endpoint working correctly")
            return True
        else:
            print(f"❌ FAIL: Expected status code 200, got {response.status_code}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"❌ FAIL: Request failed with error: {e}")
        return False
    except json.JSONDecodeError as e:
        print(f"❌ FAIL: Invalid JSON response: {e}")
        return False

def test_contact_form_valid():
    """Test contact form with valid data"""
    print("\n=== Testing Contact Form - Valid Submission ===")
    
    valid_data = {
        "name": "John Doe",
        "email": "john.doe@example.com",
        "message": "Hello, I'm interested in your portfolio and would like to discuss potential opportunities."
    }
    
    try:
        response = requests.post(
            f"{API_BASE}/contact",
            json=valid_data,
            headers={'Content-Type': 'application/json'},
            timeout=10
        )
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 200:
            data = response.json()
            
            # Check if success field is present and true
            if not data.get('success'):
                print(f"❌ FAIL: Expected success=true, got {data.get('success')}")
                return False
                
            # Check if message field is present
            if not data.get('message'):
                print("❌ FAIL: Missing success message")
                return False
                
            print("✅ PASS: Valid contact form submission working correctly")
            return True
        else:
            print(f"❌ FAIL: Expected status code 200, got {response.status_code}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"❌ FAIL: Request failed with error: {e}")
        return False
    except json.JSONDecodeError as e:
        print(f"❌ FAIL: Invalid JSON response: {e}")
        return False

def test_contact_form_missing_fields():
    """Test contact form with missing required fields"""
    print("\n=== Testing Contact Form - Missing Fields ===")
    
    test_cases = [
        {"name": "John Doe", "email": "john@example.com"},  # Missing message
        {"name": "John Doe", "message": "Hello"},  # Missing email
        {"email": "john@example.com", "message": "Hello"},  # Missing name
        {}  # Missing all fields
    ]
    
    all_passed = True
    
    for i, invalid_data in enumerate(test_cases, 1):
        print(f"\nTest Case {i}: {invalid_data}")
        
        try:
            response = requests.post(
                f"{API_BASE}/contact",
                json=invalid_data,
                headers={'Content-Type': 'application/json'},
                timeout=10
            )
            print(f"Status Code: {response.status_code}")
            print(f"Response: {response.text}")
            
            if response.status_code == 400:
                data = response.json()
                if 'error' in data and 'Missing required fields' in data['error']:
                    print(f"✅ PASS: Test case {i} correctly rejected")
                else:
                    print(f"❌ FAIL: Test case {i} - Expected 'Missing required fields' error")
                    all_passed = False
            else:
                print(f"❌ FAIL: Test case {i} - Expected status code 400, got {response.status_code}")
                all_passed = False
                
        except requests.exceptions.RequestException as e:
            print(f"❌ FAIL: Test case {i} - Request failed with error: {e}")
            all_passed = False
        except json.JSONDecodeError as e:
            print(f"❌ FAIL: Test case {i} - Invalid JSON response: {e}")
            all_passed = False
    
    return all_passed

def test_contact_form_invalid_email():
    """Test contact form with invalid email format"""
    print("\n=== Testing Contact Form - Invalid Email Format ===")
    
    invalid_emails = [
        "invalid-email",
        "invalid@",
        "@invalid.com",
        "invalid.email",
        "invalid@.com",
        "invalid@domain",
        ""
    ]
    
    all_passed = True
    
    for i, invalid_email in enumerate(invalid_emails, 1):
        print(f"\nTest Case {i}: Email = '{invalid_email}'")
        
        invalid_data = {
            "name": "John Doe",
            "email": invalid_email,
            "message": "Test message"
        }
        
        try:
            response = requests.post(
                f"{API_BASE}/contact",
                json=invalid_data,
                headers={'Content-Type': 'application/json'},
                timeout=10
            )
            print(f"Status Code: {response.status_code}")
            print(f"Response: {response.text}")
            
            if response.status_code == 400:
                data = response.json()
                if 'error' in data and 'Invalid email format' in data['error']:
                    print(f"✅ PASS: Test case {i} correctly rejected invalid email")
                else:
                    print(f"❌ FAIL: Test case {i} - Expected 'Invalid email format' error")
                    all_passed = False
            else:
                print(f"❌ FAIL: Test case {i} - Expected status code 400, got {response.status_code}")
                all_passed = False
                
        except requests.exceptions.RequestException as e:
            print(f"❌ FAIL: Test case {i} - Request failed with error: {e}")
            all_passed = False
        except json.JSONDecodeError as e:
            print(f"❌ FAIL: Test case {i} - Invalid JSON response: {e}")
            all_passed = False
    
    return all_passed

def test_invalid_endpoints():
    """Test invalid endpoints return 404"""
    print("\n=== Testing Invalid Endpoints ===")
    
    invalid_endpoints = [
        "/api/nonexistent",
        "/api/users",
        "/api/admin"
    ]
    
    all_passed = True
    
    for endpoint in invalid_endpoints:
        print(f"\nTesting: {endpoint}")
        
        try:
            response = requests.get(f"{BASE_URL}{endpoint}", timeout=10)
            print(f"Status Code: {response.status_code}")
            print(f"Response: {response.text}")
            
            if response.status_code == 404:
                print(f"✅ PASS: {endpoint} correctly returns 404")
            else:
                print(f"❌ FAIL: {endpoint} - Expected status code 404, got {response.status_code}")
                all_passed = False
                
        except requests.exceptions.RequestException as e:
            print(f"❌ FAIL: {endpoint} - Request failed with error: {e}")
            all_passed = False
    
    return all_passed

def main():
    """Run all backend API tests"""
    print("🚀 Starting Backend API Tests for Portfolio Website")
    print(f"Base URL: {BASE_URL}")
    print(f"API Base: {API_BASE}")
    print(f"Test started at: {datetime.now().isoformat()}")
    
    # Run all tests
    test_results = {
        "Health Check": test_health_endpoint(),
        "Stats Endpoint": test_stats_endpoint(),
        "Contact Form Valid": test_contact_form_valid(),
        "Contact Form Missing Fields": test_contact_form_missing_fields(),
        "Contact Form Invalid Email": test_contact_form_invalid_email(),
        "Invalid Endpoints": test_invalid_endpoints()
    }
    
    # Summary
    print("\n" + "="*60)
    print("📊 TEST SUMMARY")
    print("="*60)
    
    passed = 0
    total = len(test_results)
    
    for test_name, result in test_results.items():
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{test_name}: {status}")
        if result:
            passed += 1
    
    print(f"\nOverall Result: {passed}/{total} tests passed")
    
    if passed == total:
        print("🎉 All tests passed! Backend API is working correctly.")
        return 0
    else:
        print("⚠️  Some tests failed. Please check the issues above.")
        return 1

if __name__ == "__main__":
    sys.exit(main())