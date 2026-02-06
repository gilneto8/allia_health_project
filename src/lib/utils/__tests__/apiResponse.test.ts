import { successResponse, errorResponse, validationErrorResponse } from '../apiResponse';
import { NextResponse } from 'next/server';

// Mock NextResponse
jest.mock('next/server', () => ({
  NextResponse: {
    json: jest.fn(),
  },
}));

const mockNextResponse = NextResponse as jest.Mocked<typeof NextResponse>;

describe('API Response Utilities', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('successResponse', () => {
    test('should call NextResponse.json with correct data and default status 200', () => {
      const testData = { message: 'Success!' };
      successResponse(testData);

      expect(mockNextResponse.json).toHaveBeenCalledWith(
        {
          success: true,
          data: testData,
        },
        { status: 200 }
      );
    });

    test('should call NextResponse.json with custom status code', () => {
      const testData = { id: '123' };
      successResponse(testData, 201);

      expect(mockNextResponse.json).toHaveBeenCalledWith(
        {
          success: true,
          data: testData,
        },
        { status: 201 }
      );
    });
  });

  describe('errorResponse', () => {
    test('should call NextResponse.json with error message and default status 500', () => {
      const errorMessage = 'Something went wrong';
      errorResponse(errorMessage);

      expect(mockNextResponse.json).toHaveBeenCalledWith(
        {
          success: false,
          error: errorMessage,
        },
        { status: 500 }
      );
    });

    test('should call NextResponse.json with custom status code', () => {
      const errorMessage = 'Not found';
      errorResponse(errorMessage, 404);

      expect(mockNextResponse.json).toHaveBeenCalledWith(
        {
          success: false,
          error: errorMessage,
        },
        { status: 404 }
      );
    });
  });

  describe('validationErrorResponse', () => {
    test('should call NextResponse.json with validation error and status 400', () => {
      const validationErrors = [
        { field: 'patientId', message: 'Required' },
        { field: 'content', message: 'Too short' },
      ];
      validationErrorResponse(validationErrors);

      expect(mockNextResponse.json).toHaveBeenCalledWith(
        {
          success: false,
          error: 'Validation failed',
          details: validationErrors,
        },
        { status: 400 }
      );
    });
  });
});
