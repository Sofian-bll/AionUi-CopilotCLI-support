/**
 * @license
 * Copyright 2025 AionUi (aionui.com)
 * SPDX-License-Identifier: Apache-2.0
 */

import { describe, expect, it, jest } from '@jest/globals';

// Mock child_process.exec before importing the module under test
const execMock = jest.fn((cmd: string, options: any, callback: any) => {
  const cb = typeof options === 'function' ? options : callback;
  cb?.(null, 'No MCP servers configured\n', '');
});

jest.mock('child_process', () => ({
  exec: execMock,
}));

// Mock electron to avoid needing the native binary during tests
jest.mock('electron', () => ({
  app: {
    getPath: () => '/tmp',
    getLocale: () => 'en-US',
  },
}));

import { GeminiMcpAgent } from '../../src/process/services/mcpServices/agents/GeminiMcpAgent';

describe('GeminiMcpAgent', () => {
  it('uses provided cliPath when detecting MCP servers', async () => {
    const agent = new GeminiMcpAgent();

    await agent.detectMcpServers('/opt/homebrew/bin/gemini');

    expect(execMock).toHaveBeenCalled();
    const command = execMock.mock.calls[0][0] as string;
    expect(command).toContain('/opt/homebrew/bin/gemini');
  });
});
