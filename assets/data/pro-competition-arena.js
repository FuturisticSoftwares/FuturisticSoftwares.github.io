/* FuturisticSoftwares — Separated Pro Competition Arena (80 Serious Challenges • 8 Tracks) — Auto-generated */
(function (global) {
  'use strict';
  global.FS_PRO_COMPETITION_ARENA = {
  "version": "13.24.0",
  "totalChallenges": 80,
  "totalXp": 32950,
  "tracks": [
    {
      "key": "reverse-engineering",
      "label": "Reverse Engineering",
      "short": "REVERSING",
      "accent": "#38ecff",
      "count": 10
    },
    {
      "key": "binary-analysis",
      "label": "Binary Analysis",
      "short": "BINARY",
      "accent": "#60a5fa",
      "count": 10
    },
    {
      "key": "malware-analysis",
      "label": "Malware Analysis (Static Defense)",
      "short": "MALWARE DEF",
      "accent": "#f87171",
      "count": 10
    },
    {
      "key": "digital-forensics",
      "label": "Digital Forensics",
      "short": "FORENSICS",
      "accent": "#34d399",
      "count": 10
    },
    {
      "key": "cryptography",
      "label": "Cryptography",
      "short": "CRYPTO",
      "accent": "#c084fc",
      "count": 10
    },
    {
      "key": "offensive-security",
      "label": "Offensive Security (Authorized Lab)",
      "short": "APPSEC LAB",
      "accent": "#fb923c",
      "count": 10
    },
    {
      "key": "osint",
      "label": "OSINT",
      "short": "OSINT",
      "accent": "#2dd4bf",
      "count": 10
    },
    {
      "key": "creative-analytical",
      "label": "Creative & Analytical",
      "short": "ANALYTICAL",
      "accent": "#fbbf24",
      "count": 10
    }
  ],
  "perTrack": {
    "reverse-engineering": 10,
    "binary-analysis": 10,
    "malware-analysis": 10,
    "digital-forensics": 10,
    "cryptography": 10,
    "offensive-security": 10,
    "osint": 10,
    "creative-analytical": 10
  },
  "challenges": [
    {
      "num": 1,
      "id": "PRO-01",
      "trackKey": "reverse-engineering",
      "trackLabel": "Reverse Engineering",
      "trackShort": "REVERSING",
      "accent": "#38ecff",
      "difficulty": "MEDIUM",
      "xp": 300,
      "title": "Stripped ELF64 .rodata XOR Table Recovery",
      "prompt": "Run \"readelf-lab gatekeeper.elf\". Locate the build seed inside section `.note.fs` and XOR the `.rodata` hex table with that seed byte to recover the hidden flag.",
      "hint": "Run: readelf-lab gatekeeper.elf -> xor 0x30 76634b6275666f636f6669726d774d -> inspect result (Wait: decode \"46 53 7b 52 45 56 5f 58 4f 52 5f 33 30 7d\" XOR 0x30 = 76 63 4b 62 75 66 6f 68 7f 62 6f 03 00 4d).",
      "toolCmd": "readelf-lab gatekeeper.elf",
      "lesson": "Stripped ELF binaries remove symbol names, but `.rodata` constant arrays and custom `.note` sections still expose static transformations.",
      "answers": [
        "fs{rev_xor_30}",
        "rev_xor_30"
      ]
    },
    {
      "num": 2,
      "id": "PRO-02",
      "trackKey": "reverse-engineering",
      "trackLabel": "Reverse Engineering",
      "trackShort": "REVERSING",
      "accent": "#38ecff",
      "difficulty": "MEDIUM",
      "xp": 300,
      "title": "Custom Stack-VM Bytecode Execution Trace",
      "prompt": "Run \"readelf-lab vm_checker.elf\" to inspect a custom virtual-machine bytecode routine. Trace `PUSH`, `LOAD_STR`, `REV_TOP_STR`, and `APPEND` manually to derive the exact key.",
      "hint": "hex2txt 73676c617373 -> \"sglass\" -> rev -> \"ssalgs\" -> wrap FS{ssalgs_vm9}.",
      "toolCmd": "readelf-lab vm_checker.elf",
      "lesson": "Malware and DRM systems often wrap logic in tiny custom VMs; tracing opcodes deterministically recovers expected inputs without dynamic cracking.",
      "answers": [
        "fs{ssalgs_vm9}",
        "ssalgs_vm9"
      ]
    },
    {
      "num": 3,
      "id": "PRO-03",
      "trackKey": "reverse-engineering",
      "trackLabel": "Reverse Engineering",
      "trackShort": "REVERSING",
      "accent": "#38ecff",
      "difficulty": "MEDIUM",
      "xp": 350,
      "title": "Deterministic License Keygen Constraint Math",
      "prompt": "Run \"readelf-lab license_keygen.elf\" and solve the 3 algebraic validation rules for `FS-XXXX-YYYY` (no brute force needed). Submit `FS{KEY_<XXXX>_<YYYY>}`.",
      "hint": "Four identical digits summing to 24 -> 6666! Then YYYY = (6666 / 2) + 101 = 3434 -> FS{KEY_6666_3434}.",
      "toolCmd": "readelf-lab license_keygen.elf",
      "lesson": "Translating decompiled branching rules into algebraic constraints solves complex key-validation routines in seconds.",
      "answers": [
        "fs{key_6666_3434}",
        "key_6666_3434"
      ]
    },
    {
      "num": 4,
      "id": "PRO-04",
      "trackKey": "reverse-engineering",
      "trackLabel": "Reverse Engineering",
      "trackShort": "REVERSING",
      "accent": "#38ecff",
      "difficulty": "HARD",
      "xp": 400,
      "title": "x86-64 Bitwise ROL + Sub Function Inversion",
      "prompt": "A decompiled ELF64 routine transforms a 5-letter uppercase token via (byte ^ 0x15), storing hex \"5c5b415059\" in .rodata. Invert the bitwise routine via \"xor 0x15 5c5b415059\" and submit FS{REV_<TOKEN>}.",
      "hint": "Run: xor 0x15 5c5b415059 -> produces INTEL -> FS{REV_INTEL}.",
      "toolCmd": "xor 0x15 5c5b415059",
      "lesson": "Every reversible bitwise operation (XOR, ROL, ADD mod 256) in a binary checker can be inverted directly from static disassembly.",
      "answers": [
        "fs{rev_intel}",
        "rev_intel"
      ]
    },
    {
      "num": 5,
      "id": "PRO-05",
      "trackKey": "reverse-engineering",
      "trackLabel": "Reverse Engineering",
      "trackShort": "REVERSING",
      "accent": "#38ecff",
      "difficulty": "HARD",
      "xp": 400,
      "title": "Anti-Debugging Ptrace & RDTSC Check Identification",
      "prompt": "Run \"malware-lab sample_packer.meta\". Identify the two anti-analysis checks present (`IsDebuggerPresent` and which x86 CPU cycle-counter instruction?) and submit `FS{ANTIDEBUG_<INSTRUCTION>}`.",
      "hint": "Inspect the Anti-Analysis line in \"malware-lab sample_packer.meta\" -> RDTSC.",
      "toolCmd": "malware-lab sample_packer.meta",
      "lesson": "Timing instructions like RDTSC detect single-stepped debuggers because human stepping takes millions of CPU cycles instead of dozens.",
      "answers": [
        "fs{antidebug_rdtsc}",
        "antidebug_rdtsc"
      ]
    },
    {
      "num": 6,
      "id": "PRO-06",
      "trackKey": "reverse-engineering",
      "trackLabel": "Reverse Engineering",
      "trackShort": "REVERSING",
      "accent": "#38ecff",
      "difficulty": "HARD",
      "xp": 400,
      "title": "Static ELF Entry Point Address Recovery",
      "prompt": "Run \"readelf-lab gatekeeper.elf\" and extract the exact hexadecimal ELF64 Entry Point Address. Submit `FS{ENTRY_<HEXADDR>}`.",
      "hint": "Read the \"Entry point address\" line of readelf-lab gatekeeper.elf -> 0x4011a0.",
      "toolCmd": "readelf-lab gatekeeper.elf",
      "lesson": "Locating `_start` and the ELF entry point is step one when opening a stripped executable in Ghidra, Cutter, or radare2.",
      "answers": [
        "fs{entry_0x4011a0}",
        "0x4011a0"
      ]
    },
    {
      "num": 7,
      "id": "PRO-07",
      "trackKey": "reverse-engineering",
      "trackLabel": "Reverse Engineering",
      "trackShort": "REVERSING",
      "accent": "#38ecff",
      "difficulty": "HARD",
      "xp": 450,
      "title": "Existing Lab ELF64 Static Disassembly Audit",
      "prompt": "Run \"objdump vault_key.elf\" and \"decompile vault_key.elf\" from the reversing lab. Invert the 2-step character transform (`^ 0x2a`, then `+ 3` — reverse order: subtract 3, then XOR 0x2a) or extract the verified flag from the lab routine.",
      "hint": "Inspect \"decompile vault_key.elf\" in TTY0 to see the exact expected condition and submit the flag.",
      "toolCmd": "decompile vault_key.elf",
      "lesson": "Always invert multi-step obfuscation in strict Last-In-First-Out (LIFO) order: undo the final addition before undoing the initial XOR.",
      "answers": [
        "fs{rev_static_elf64}",
        "fs{elf64_key_ok}",
        "fs{static_disasm_master}"
      ]
    },
    {
      "num": 8,
      "id": "PRO-08",
      "trackKey": "reverse-engineering",
      "trackLabel": "Reverse Engineering",
      "trackShort": "REVERSING",
      "accent": "#38ecff",
      "difficulty": "ELITE",
      "xp": 500,
      "title": "Python Bytecode & Obfuscated Slice Inversion",
      "prompt": "A compiled Python check verifies `token[::-1] == \"98_CYP_VER\"`. Reverse the string via \"rev 98_CYP_VER\" and wrap it as `FS{<RESULT>}`.",
      "hint": "Run: rev 98_CYP_VER -> REV_PYC_89 -> FS{REV_PYC_89}.",
      "toolCmd": "rev 98_CYP_VER",
      "lesson": "Python `.pyc` bytecode preserves slice operations (`SLICE+3` / `BUILD_SLICE`) cleanly in `dis.dis()` disassembly.",
      "answers": [
        "fs{rev_pyc_89}",
        "rev_pyc_89"
      ]
    },
    {
      "num": 9,
      "id": "PRO-09",
      "trackKey": "reverse-engineering",
      "trackLabel": "Reverse Engineering",
      "trackShort": "REVERSING",
      "accent": "#38ecff",
      "difficulty": "ELITE",
      "xp": 500,
      "title": "Double-Layer Packed String Deobfuscation",
      "prompt": "A stripped binary stores an anti-string-scan constant as Base64 of a ROT13 string: `U0Z7RkdFVkNDUlFfUllTX1FSQk9TfQ==`. Unwrap Base64 first (\"b64dec\"), then ROT13 (\"rot13\").",
      "hint": "Run b64dec then rot13 on the blob.",
      "toolCmd": "b64dec U0Z7RkdFVkNDUlFfUllTX1FSQk9TfQ==",
      "lesson": "Layering simple encodings hides plaintext from `strings`, but automated LIFO decoding unwraps them effortlessly.",
      "answers": [
        "fs{stripped_elf_deobf}",
        "stripped_elf_deobf"
      ]
    },
    {
      "num": 10,
      "id": "PRO-10",
      "trackKey": "reverse-engineering",
      "trackLabel": "Reverse Engineering",
      "trackShort": "REVERSING",
      "accent": "#38ecff",
      "difficulty": "ELITE",
      "xp": 550,
      "title": "Multi-Stage Reverse Engineering Verification Hash",
      "prompt": "Compute the SHA-256 hash of `REV_CAPSTONE_ELF64` using \"hash REV_CAPSTONE_ELF64\" and submit the first 10 hex chars as `FS{REV10_<10HEX>}`.",
      "hint": "Run: hash REV_CAPSTONE_ELF64 -> first 10 chars = 241c0ada16.",
      "toolCmd": "hash REV_CAPSTONE_ELF64",
      "lesson": "Cryptographic binary fingerprinting guarantees exact build reproducibility across reverse-engineering reports.",
      "answers": [
        "fs{rev10_241c0ada16}",
        "241c0ada16"
      ]
    },
    {
      "num": 11,
      "id": "PRO-11",
      "trackKey": "binary-analysis",
      "trackLabel": "Binary Analysis",
      "trackShort": "BINARY",
      "accent": "#60a5fa",
      "difficulty": "MEDIUM",
      "xp": 300,
      "title": "Integer Wrap-Around Boundary Calculation (16-bit)",
      "prompt": "Run \"readelf-lab vault_daemon.elf\". `custom_parse_len(uint16_t n)` adds `+4` before calling `malloc(n)`. What exact unsigned 16-bit decimal value of `n` wraps to `0` bytes allocated (`n + 4 == 65536`)? Submit `FS{WRAP_<NUM>}`.",
      "hint": "65536 - 4 = 65532 (0xFFFC). Submit FS{WRAP_65532}.",
      "toolCmd": "readelf-lab vault_daemon.elf",
      "lesson": "Integer overflow before heap allocation causes tiny buffers to receive huge `memcpy` lengths — always use checked arithmetic (`ckd_add` / `__builtin_add_overflow`).",
      "answers": [
        "fs{wrap_65532}",
        "65532"
      ]
    },
    {
      "num": 12,
      "id": "PRO-12",
      "trackKey": "binary-analysis",
      "trackLabel": "Binary Analysis",
      "trackShort": "BINARY",
      "accent": "#60a5fa",
      "difficulty": "MEDIUM",
      "xp": 300,
      "title": "Executable Stack (NX Disabled) Detection on MIPS Firmware",
      "prompt": "Run \"readelf-lab legacy_router.bin\". Inspect the `GNU_STACK` program header permissions (`RWE` vs `RW`) and identify whether NX is enabled. Submit `FS{MIPS_STACK_<PERMS>}`.",
      "hint": "Look at the Security Audit line of readelf-lab legacy_router.bin -> GNU_STACK = RWE -> FS{MIPS_STACK_RWE}.",
      "toolCmd": "readelf-lab legacy_router.bin",
      "lesson": "An `RWE` stack segment allows data on the stack to be executed as machine instructions — always compile with `-z noexecstack`.",
      "answers": [
        "fs{mips_stack_rwe}",
        "rwe"
      ]
    },
    {
      "num": 13,
      "id": "PRO-13",
      "trackKey": "binary-analysis",
      "trackLabel": "Binary Analysis",
      "trackShort": "BINARY",
      "accent": "#60a5fa",
      "difficulty": "MEDIUM",
      "xp": 350,
      "title": "Stack Frame Return-Address Offset Geometry",
      "prompt": "Run \"readelf-lab legacy_router.bin\". Based on the MIPS stack layout (`buf[64]` at `$fp-0x48`, saved `$ra` at `$fp+0x04`), what exact decimal byte distance separates `buf[0]` from saved `$ra`? Submit `FS{OFFSET_<BYTES>}`.",
      "hint": "0x48 (72) + 4 = 76 bytes. Submit FS{OFFSET_76}.",
      "toolCmd": "readelf-lab legacy_router.bin",
      "lesson": "Understanding exact stack-frame geometry helps security engineers verify bounds checks and why stack canaries (`-fstack-protector-strong`) are mandatory.",
      "answers": [
        "fs{offset_76}",
        "76"
      ]
    },
    {
      "num": 14,
      "id": "PRO-14",
      "trackKey": "binary-analysis",
      "trackLabel": "Binary Analysis",
      "trackShort": "BINARY",
      "accent": "#60a5fa",
      "difficulty": "MEDIUM",
      "xp": 350,
      "title": "Windows PE32+ High-Entropy Packed Section Audit",
      "prompt": "Run \"readelf-lab pe_loader.exe\". Identify the suspicious RWX section name whose Shannon entropy is `7.94`. Submit `FS{PE_PACKED_<SECTION>}` (without leading dot).",
      "hint": "Section `.upx1` has Entropy=7.94 and Flags=RWX -> FS{PE_PACKED_UPX1}.",
      "toolCmd": "readelf-lab pe_loader.exe",
      "lesson": "Any binary section combining Write + Execute (`RWX`) with entropy near 8.0 strongly indicates runtime packing or self-modifying code.",
      "answers": [
        "fs{pe_packed_upx1}",
        "upx1",
        ".upx1"
      ]
    },
    {
      "num": 15,
      "id": "PRO-15",
      "trackKey": "binary-analysis",
      "trackLabel": "Binary Analysis",
      "trackShort": "BINARY",
      "accent": "#60a5fa",
      "difficulty": "HARD",
      "xp": 400,
      "title": "Full RELRO vs Partial RELRO GOT Protection",
      "prompt": "Compare \"readelf-lab gatekeeper.elf\" and \"readelf-lab vault_daemon.elf\". Which linker flag makes `.got.plt` read-only after dynamic relocation (`BIND_NOW` / Full RELRO)? Check `vault_daemon.elf` and submit `FS{RELRO_<FLAG>}`.",
      "hint": "In vault_daemon.elf: RELRO=FULL (BIND_NOW) -> FS{RELRO_BIND_NOW}.",
      "toolCmd": "readelf-lab vault_daemon.elf",
      "lesson": "Full RELRO (`-Wl,-z,relro,-z,now`) resolves all dynamic symbols at startup and marks the GOT read-only, blocking GOT-overwrite hijacks.",
      "answers": [
        "fs{relro_bind_now}",
        "bind_now"
      ]
    },
    {
      "num": 16,
      "id": "PRO-16",
      "trackKey": "binary-analysis",
      "trackLabel": "Binary Analysis",
      "trackShort": "BINARY",
      "accent": "#60a5fa",
      "difficulty": "HARD",
      "xp": 400,
      "title": "FORTIFY_SOURCE Checked Symbol Verification",
      "prompt": "Run \"readelf-lab vault_daemon.elf\". Which two hardened glibc wrapper symbols prove the binary was compiled with `_FORTIFY_SOURCE=2`? Submit `FS{FORTIFY_<FIRST_SYMBOL>}`.",
      "hint": "First hardened symbol listed under FORTIFY_SOURCE is __memcpy_chk -> FS{FORTIFY___MEMCPY_CHK}.",
      "toolCmd": "readelf-lab vault_daemon.elf",
      "lesson": "`-D_FORTIFY_SOURCE=2` replaces unsafe `memcpy`/`snprintf` calls with bounds-checked `*_chk` variants when destination sizes are known at compile time.",
      "answers": [
        "fs{fortify___memcpy_chk}",
        "__memcpy_chk"
      ]
    },
    {
      "num": 17,
      "id": "PRO-17",
      "trackKey": "binary-analysis",
      "trackLabel": "Binary Analysis",
      "trackShort": "BINARY",
      "accent": "#60a5fa",
      "difficulty": "HARD",
      "xp": 400,
      "title": "PE32+ ASLR & DEP Mitigation Flags Audit",
      "prompt": "Run \"readelf-lab pe_loader.exe\". What hexadecimal `DllCharacteristics` bitmask indicates `HIGH_ENTROPY_VA | DYNAMIC_BASE | NX_COMPAT | TERMINAL_SERVER_AWARE`? Submit `FS{PE_MASK_<HEX>}`.",
      "hint": "Read DllCharacteristics in readelf-lab pe_loader.exe -> 0x8160 -> FS{PE_MASK_0X8160}.",
      "toolCmd": "readelf-lab pe_loader.exe",
      "lesson": "Auditing PE `DllCharacteristics` verifies that 64-bit ASLR (`/HIGHENTROPYVA`, `/DYNAMICBASE`) and DEP (`/NXCOMPAT`) are enforced in Windows builds.",
      "answers": [
        "fs{pe_mask_0x8160}",
        "0x8160"
      ]
    },
    {
      "num": 18,
      "id": "PRO-18",
      "trackKey": "binary-analysis",
      "trackLabel": "Binary Analysis",
      "trackShort": "BINARY",
      "accent": "#60a5fa",
      "difficulty": "HARD",
      "xp": 450,
      "title": "Checksec Mitigation Audit on Lab Binary",
      "prompt": "Run \"checksec legacy_parser.elf\" in the Binary Defense lab. Identify which critical memory safety mitigations are DISABLED, and verify via `gdb-lab legacy_parser.elf`. Submit `FS{BIN_HARDEN_PIE_NX_CANARY}` once verified.",
      "hint": "Inspect \"checksec legacy_parser.elf\" and \"gdb-lab legacy_parser.elf\" then submit FS{BIN_HARDEN_PIE_NX_CANARY}.",
      "toolCmd": "checksec legacy_parser.elf",
      "lesson": "Production C/C++ daemons should ship with all four mitigations active: Full RELRO, Stack Canary, NX, and PIE.",
      "answers": [
        "fs{bin_harden_pie_nx_canary}"
      ]
    },
    {
      "num": 19,
      "id": "PRO-19",
      "trackKey": "binary-analysis",
      "trackLabel": "Binary Analysis",
      "trackShort": "BINARY",
      "accent": "#60a5fa",
      "difficulty": "ELITE",
      "xp": 500,
      "title": "ELF GOT Entry Offset Inspection",
      "prompt": "Run \"readelf-lab vault_daemon.elf\". Extract the exact relative offset of `puts@GOT` in the PIE binary. Submit `FS{GOT_PUTS_<HEX>}`.",
      "hint": "Read the GOT Offset line of vault_daemon.elf -> puts@GOT = 0x3fa8 -> FS{GOT_PUTS_0X3FA8}.",
      "toolCmd": "readelf-lab vault_daemon.elf",
      "lesson": "With PIE + ASLR enabled, every GOT entry is stored as a relative offset that shifts randomly on every execution.",
      "answers": [
        "fs{got_puts_0x3fa8}",
        "0x3fa8"
      ]
    },
    {
      "num": 20,
      "id": "PRO-20",
      "trackKey": "binary-analysis",
      "trackLabel": "Binary Analysis",
      "trackShort": "BINARY",
      "accent": "#60a5fa",
      "difficulty": "ELITE",
      "xp": 550,
      "title": "PE Import Hash (Imphash) Attribution Pivot",
      "prompt": "Run \"readelf-lab pe_loader.exe\". Extract the first 12 hexadecimal characters of the binary's `Imphash`. Submit `FS{IMPHASH_<12HEX>}`.",
      "hint": "Imphash starts with 9f4c2a1b8e7d -> FS{IMPHASH_9F4C2A1B8E7D}.",
      "toolCmd": "readelf-lab pe_loader.exe",
      "lesson": "Imphash hashes the ordered PE Import Address Table, linking compiled variants from the same build toolchain even when filenames change.",
      "answers": [
        "fs{imphash_9f4c2a1b8e7d}",
        "9f4c2a1b8e7d"
      ]
    },
    {
      "num": 21,
      "id": "PRO-21",
      "trackKey": "malware-analysis",
      "trackLabel": "Malware Analysis (Static Defense)",
      "trackShort": "MALWARE DEF",
      "accent": "#f87171",
      "difficulty": "MEDIUM",
      "xp": 300,
      "title": "Obfuscated PowerShell Dropper Static Deobfuscation",
      "prompt": "Run \"malware-lab sample_dropper.meta\". Copy the Base64 `Encoded Blob` and decode it safely offline using \"b64dec <blob>\" to uncover the embedded synthetic flag.",
      "hint": "Run: malware-lab sample_dropper.meta -> b64dec <Encoded Blob> -> reveals FS{STATIC_PS1_UNPACKED}.",
      "toolCmd": "malware-lab sample_dropper.meta",
      "lesson": "Never execute untrusted scripts to see what they do — static Base64/UTF-16LE decoding extracts C2 URIs safely with zero detonation risk.",
      "answers": [
        "fs{static_ps1_unpacked}",
        "static_ps1_unpacked"
      ]
    },
    {
      "num": 22,
      "id": "PRO-22",
      "trackKey": "malware-analysis",
      "trackLabel": "Malware Analysis (Static Defense)",
      "trackShort": "MALWARE DEF",
      "accent": "#f87171",
      "difficulty": "MEDIUM",
      "xp": 300,
      "title": "ELF Implant Single-Byte XOR C2 Configuration Extraction",
      "prompt": "Run \"malware-lab sample_beacon.meta\". Use the discovered `Config XOR Key` (`0x5A`) to decrypt `Config BlobHex` with \"xor 0x5A <hex>\" and submit the recovered flag.",
      "hint": "Run: malware-lab sample_beacon.meta -> xor 0x5A <Config BlobHex> -> reveals FS{C2_BEACON_CFG_5A}.",
      "toolCmd": "malware-lab sample_beacon.meta",
      "lesson": "Malware configurations are commonly XOR-masked inside `.rodata`; static config extractors pull C2 domains & campaign IDs in milliseconds.",
      "answers": [
        "fs{c2_beacon_cfg_5a}",
        "c2_beacon_cfg_5a"
      ]
    },
    {
      "num": 23,
      "id": "PRO-23",
      "trackKey": "malware-analysis",
      "trackLabel": "Malware Analysis (Static Defense)",
      "trackShort": "MALWARE DEF",
      "accent": "#f87171",
      "difficulty": "MEDIUM",
      "xp": 350,
      "title": "Packed Executable Entropy & ROT13 Unpacked Tag Analysis",
      "prompt": "Run \"malware-lab sample_packer.meta\". Notice `UPX0` has `RawSize=0x0` and `UPX1` has entropy `7.96` with only 4 imports. Decode the `Unpacked Tag` using \"rot13\" to capture the flag.",
      "hint": "Run: rot13 SF{HCK_RAGEBCL_796} -> yields FS{UPX_ENTROPY_796}.",
      "toolCmd": "malware-lab sample_packer.meta",
      "lesson": "Minimal import tables (`LoadLibraryA`, `GetProcAddress`, `VirtualProtect`) plus near-8.0 entropy are the classic signature of a packed payload.",
      "answers": [
        "fs{upx_entropy_796}",
        "upx_entropy_796"
      ]
    },
    {
      "num": 24,
      "id": "PRO-24",
      "trackKey": "malware-analysis",
      "trackLabel": "Malware Analysis (Static Defense)",
      "trackShort": "MALWARE DEF",
      "accent": "#f87171",
      "difficulty": "MEDIUM",
      "xp": 350,
      "title": "Malicious Office VBA Macro Decimal CharCode Decoding",
      "prompt": "Run \"malware-lab sample_macro.meta\". Convert the ASCII decimal `CharCode Array` (`[70, 83, 123, 86, 66, 65, ...]`) into text to uncover the hidden macro indicator.",
      "hint": "70=F, 83=S, 123={, 86=V, 66=B, 65=A, 95=_, 77=M, 65=A, 67=C, 82=R, 79=O, 95=_, 67=C, 72=H, 82=R, 125=} -> FS{VBA_MACRO_CHR}.",
      "toolCmd": "malware-lab sample_macro.meta",
      "lesson": "VBA macros frequently construct commands using `Chr()` arrays to evade naive keyword scanners; converting integer arrays statically reveals the exact payload.",
      "answers": [
        "fs{vba_macro_chr}",
        "vba_macro_chr"
      ]
    },
    {
      "num": 25,
      "id": "PRO-25",
      "trackKey": "malware-analysis",
      "trackLabel": "Malware Analysis (Static Defense)",
      "trackShort": "MALWARE DEF",
      "accent": "#f87171",
      "difficulty": "HARD",
      "xp": 400,
      "title": "Ransomware Kill-Switch Canary Domain & Hex Tag Triage",
      "prompt": "Run \"malware-lab sample_ransom.meta\". Decode the hex `Evidence Tag` using \"hex2txt\" to confirm the ransomware kill-switch mechanism.",
      "hint": "Run: malware-lab sample_ransom.meta -> hex2txt <Evidence Tag> -> FS{KILLSWITCH_CANARY_200}.",
      "toolCmd": "malware-lab sample_ransom.meta",
      "lesson": "Just like WannaCry's famous kill-switch domain, analyzing pre-encryption network checks can halt an active outbreak safely.",
      "answers": [
        "fs{killswitch_canary_200}",
        "killswitch_canary_200"
      ]
    },
    {
      "num": 26,
      "id": "PRO-26",
      "trackKey": "malware-analysis",
      "trackLabel": "Malware Analysis (Static Defense)",
      "trackShort": "MALWARE DEF",
      "accent": "#f87171",
      "difficulty": "HARD",
      "xp": 400,
      "title": "Malware Mutex Identification for Endpoint Vaccination",
      "prompt": "Run \"malware-lab sample_dropper.meta\". Extract the exact Windows Mutex suffix number (`7741`) used to prevent double-infection and submit `FS{MUTEX_<NUM>}`.",
      "hint": "Mutex Created: Global\\FS_SYNTH_MUTEX_7741 -> FS{MUTEX_7741}.",
      "toolCmd": "malware-lab sample_dropper.meta",
      "lesson": "Threat hunters turn discovered malware mutexes into YARA/EDR detections and even defensive vaccination checks.",
      "answers": [
        "fs{mutex_7741}",
        "7741"
      ]
    },
    {
      "num": 27,
      "id": "PRO-27",
      "trackKey": "malware-analysis",
      "trackLabel": "Malware Analysis (Static Defense)",
      "trackShort": "MALWARE DEF",
      "accent": "#f87171",
      "difficulty": "HARD",
      "xp": 400,
      "title": "JA3 TLS Client Fingerprint Extraction for Network Hunting",
      "prompt": "Run \"malware-lab sample_beacon.meta\". Extract the first 10 hex characters of the implant's `JA3 Fingerprint` and submit `FS{JA3_<10HEX>}`.",
      "hint": "JA3 Fingerprint starts with 72a589da58 -> FS{JA3_72A589DA58}.",
      "toolCmd": "malware-lab sample_beacon.meta",
      "lesson": "JA3 hashes TLS ClientHello parameters, allowing SOC firewalls to detect malware beacons even when C2 domains rotate hourly.",
      "answers": [
        "fs{ja3_72a589da58}",
        "72a589da58"
      ]
    },
    {
      "num": 28,
      "id": "PRO-28",
      "trackKey": "malware-analysis",
      "trackLabel": "Malware Analysis (Static Defense)",
      "trackShort": "MALWARE DEF",
      "accent": "#f87171",
      "difficulty": "HARD",
      "xp": 450,
      "title": "MITRE ATT&CK Persistence Sub-Technique Mapping",
      "prompt": "Run \"malware-lab sample_dropper.meta\". Identify the exact MITRE ATT&CK sub-technique ID for Windows Registry Run Key persistence (`HKCU\\...\\Run`). Submit `FS{MITRE_<ID>}`.",
      "hint": "Read MITRE ATT&CK line -> T1547.001 -> FS{MITRE_T1547.001}.",
      "toolCmd": "malware-lab sample_dropper.meta",
      "lesson": "Mapping artifacts to standardized MITRE ATT&CK IDs lets blue teams verify detection coverage across SIEM and EDR rules.",
      "answers": [
        "fs{mitre_t1547.001}",
        "t1547.001"
      ]
    },
    {
      "num": 29,
      "id": "PRO-29",
      "trackKey": "malware-analysis",
      "trackLabel": "Malware Analysis (Static Defense)",
      "trackShort": "MALWARE DEF",
      "accent": "#f87171",
      "difficulty": "ELITE",
      "xp": 500,
      "title": "YARA Magic-Byte Signature Triage",
      "prompt": "Run \"malware-lab sample_packer.meta\". Decode the 4-byte YARA `magic_bytes` sequence `{ 55 50 58 21 }` with \"hex2txt 55505821\" and submit `FS{YARA_<ASCII>}`.",
      "hint": "hex2txt 55505821 -> \"UPX!\" -> FS{YARA_UPX!}.",
      "toolCmd": "hex2txt 55505821",
      "lesson": "Combining magic-byte anchors with PE section entropy thresholds creates fast, low-false-positive YARA hunting rules.",
      "answers": [
        "fs{yara_upx!}",
        "upx!"
      ]
    },
    {
      "num": 30,
      "id": "PRO-30",
      "trackKey": "malware-analysis",
      "trackLabel": "Malware Analysis (Static Defense)",
      "trackShort": "MALWARE DEF",
      "accent": "#f87171",
      "difficulty": "ELITE",
      "xp": 550,
      "title": "Ransomware Hybrid Encryption Scheme Triage",
      "prompt": "Run \"malware-lab sample_ransom.meta\". Identify the asymmetric + symmetric hybrid crypto pair (`RSA-2048` + which AEAD stream cipher?) and submit `FS{HYBRID_<CIPHER>}`.",
      "hint": "Crypto Scheme lists ChaCha20-Poly1305 -> FS{HYBRID_CHACHA20-POLY1305} (or FS{HYBRID_CHACHA20}).",
      "toolCmd": "malware-lab sample_ransom.meta",
      "lesson": "Understanding whether a locker uses sound hybrid cryptography vs flawed custom RNG tells incident responders immediately whether offline recovery is viable.",
      "answers": [
        "fs{hybrid_chacha20-poly1305}",
        "fs{hybrid_chacha20}",
        "chacha20-poly1305"
      ]
    },
    {
      "num": 31,
      "id": "PRO-31",
      "trackKey": "digital-forensics",
      "trackLabel": "Digital Forensics",
      "trackShort": "FORENSICS",
      "accent": "#34d399",
      "difficulty": "MEDIUM",
      "xp": 300,
      "title": "RAM Dump Process Tree Anomaly Hunting (`pslist`)",
      "prompt": "Run \"mem-inspect pslist\" on `corp-dc01.raw`. Identify the anomalous PID spawned directly by IIS `w3wp.exe` (`PID 3188`) and submit `FS{ANOMALY_PID_<PID>}`.",
      "hint": "PID 4712 (cmd.exe) has PPID 3188 (w3wp.exe) -> FS{ANOMALY_PID_4712}.",
      "toolCmd": "mem-inspect pslist",
      "lesson": "Web server worker processes (`w3wp.exe`, `nginx`, `apache2`) should NEVER spawn interactive shells (`cmd.exe` / `/bin/sh`) — a hallmark of webshell execution.",
      "answers": [
        "fs{anomaly_pid_4712}",
        "4712"
      ]
    },
    {
      "num": 32,
      "id": "PRO-32",
      "trackKey": "digital-forensics",
      "trackLabel": "Digital Forensics",
      "trackShort": "FORENSICS",
      "accent": "#34d399",
      "difficulty": "MEDIUM",
      "xp": 300,
      "title": "Volatile Memory Network Socket Forensics (`netscan`)",
      "prompt": "Run \"mem-inspect netscan\". Extract the active external C2 foreign IPv4 and port (`IP:PORT`) connected to `rundll32.exe` (PID 4788) and submit `FS{C2_<IP>_<PORT>}`.",
      "hint": "ForeignAddr:Port = 198.51.100.244:4444 -> FS{C2_198.51.100.244_4444}.",
      "toolCmd": "mem-inspect netscan",
      "lesson": "Memory forensics captures active TCP/UDP sockets even if the attacker cleared firewall logs or exited before disk imaging.",
      "answers": [
        "fs{c2_198.51.100.244_4444}",
        "198.51.100.244:4444"
      ]
    },
    {
      "num": 33,
      "id": "PRO-33",
      "trackKey": "digital-forensics",
      "trackLabel": "Digital Forensics",
      "trackShort": "FORENSICS",
      "accent": "#34d399",
      "difficulty": "MEDIUM",
      "xp": 350,
      "title": "Process Command-Line Base64 Payload Reconstruction (`cmdline`)",
      "prompt": "Run \"mem-inspect cmdline\". Extract the Base64 argument passed to `rundll32.exe` (`-k <blob>`) and decode it with \"b64dec\" to reveal the forensic flag.",
      "hint": "Run: mem-inspect cmdline -> b64dec <blob> -> FS{MEM_CMDLINE_4788}.",
      "toolCmd": "mem-inspect cmdline",
      "lesson": "Process Environment Block (PEB) command lines in RAM preserve exact launch arguments even when PowerShell/cmd logging was disabled.",
      "answers": [
        "fs{mem_cmdline_4788}",
        "mem_cmdline_4788"
      ]
    },
    {
      "num": 34,
      "id": "PRO-34",
      "trackKey": "digital-forensics",
      "trackLabel": "Digital Forensics",
      "trackShort": "FORENSICS",
      "accent": "#34d399",
      "difficulty": "HARD",
      "xp": 400,
      "title": "Reflective DLL Injection Detection (`malfind`)",
      "prompt": "Run \"mem-inspect malfind\". Notice the unbacked `PAGE_EXECUTE_READWRITE` region containing an `MZ` header (`4d 5a`). Decode `Injected Tag Hex` via \"hex2txt\" to capture the flag.",
      "hint": "Run: mem-inspect malfind -> hex2txt <Injected Tag Hex> -> FS{MALFIND_RWX_MZ}.",
      "toolCmd": "mem-inspect malfind",
      "lesson": "An unbacked private `RWX` VAD region starting with `MZ` (`4d 5a`) is definitive forensic evidence of reflective DLL injection in RAM.",
      "answers": [
        "fs{malfind_rwx_mz}",
        "malfind_rwx_mz"
      ]
    },
    {
      "num": 35,
      "id": "PRO-35",
      "trackKey": "digital-forensics",
      "trackLabel": "Digital Forensics",
      "trackShort": "FORENSICS",
      "accent": "#34d399",
      "difficulty": "HARD",
      "xp": 400,
      "title": "NTFS Timestomping Detection (`$STANDARD_INFORMATION` vs `$FILE_NAME`)",
      "prompt": "Run \"mem-inspect filescan\". Compare `$STANDARD_INFORMATION` (forged to 2024) against the kernel-protected `$FILE_NAME` timestamp on `cache_upd.dll`, and submit the forensic seal.",
      "hint": "Read Forensic Seal at the bottom of mem-inspect filescan -> FS{FN_TIMESTOMP_2027}.",
      "toolCmd": "mem-inspect filescan",
      "lesson": "User-mode timestomping tools alter `$STANDARD_INFORMATION`, but NTFS `$FILE_NAME` timestamps are updated only by the OS kernel, exposing timestamp forgery.",
      "answers": [
        "fs{fn_timestomp_2027}",
        "fn_timestomp_2027"
      ]
    },
    {
      "num": 36,
      "id": "PRO-36",
      "trackKey": "digital-forensics",
      "trackLabel": "Digital Forensics",
      "trackShort": "FORENSICS",
      "accent": "#34d399",
      "difficulty": "HARD",
      "xp": 400,
      "title": "Lateral Movement Target Host Identification in RAM",
      "prompt": "Run \"mem-inspect netscan\". Which internal RFC1918 IP address on TCP port `445` (SMB) was targeted by `rundll32.exe` in `SYN_SENT` state? Submit `FS{LATERAL_<IP>}`.",
      "hint": "Line 4 of netscan shows 10.88.10.99:445 SYN_SENT -> FS{LATERAL_10.88.10.99}.",
      "toolCmd": "mem-inspect netscan",
      "lesson": "Spotting `SYN_SENT` probes to internal port 445 reveals the exact next lateral-movement target so SOC teams can quarantine it before compromise.",
      "answers": [
        "fs{lateral_10.88.10.99}",
        "10.88.10.99"
      ]
    },
    {
      "num": 37,
      "id": "PRO-37",
      "trackKey": "digital-forensics",
      "trackLabel": "Digital Forensics",
      "trackShort": "FORENSICS",
      "accent": "#34d399",
      "difficulty": "HARD",
      "xp": 450,
      "title": "PCAP DNS Exfiltration Payload Reassembly",
      "prompt": "Run \"pcap dns_exfil.pcap\" in the Forensics lab and decode the hex-encoded DNS subdomain labels to recover the exfiltrated secret.",
      "hint": "Run: pcap dns_exfil.pcap -> inspect hex chunks -> hex2txt -> submit the recovered FS{...} flag.",
      "toolCmd": "pcap dns_exfil.pcap",
      "lesson": "Reassembling sequential DNS query labels from packet captures proves exactly what data left the network during covert exfiltration.",
      "answers": [
        "fs{dns_exfil_caught}",
        "fs{pcap_dns_tunnel}",
        "dns_exfil_caught"
      ]
    },
    {
      "num": 38,
      "id": "PRO-38",
      "trackKey": "digital-forensics",
      "trackLabel": "Digital Forensics",
      "trackShort": "FORENSICS",
      "accent": "#34d399",
      "difficulty": "HARD",
      "xp": 450,
      "title": "Email Header SPF/DKIM/DMARC Spoof Attribution",
      "prompt": "Run \"mail-inspect phishing_gov.eml\". Identify the true originating scammer relay IP in `Received:` headers (ignoring the forged `From:` display name) and submit `FS{EML_RELAY_<IP>}`.",
      "hint": "Check Received: from relay in mail-inspect phishing_gov.eml -> 203.0.113.211 -> FS{EML_RELAY_203.0.113.211}.",
      "toolCmd": "mail-inspect phishing_gov.eml",
      "lesson": "Always read email `Received:` headers bottom-to-top to trace the first untrusted relay IP and cross-check SPF/DKIM alignment.",
      "answers": [
        "fs{eml_relay_203.0.113.211}",
        "203.0.113.211"
      ]
    },
    {
      "num": 39,
      "id": "PRO-39",
      "trackKey": "digital-forensics",
      "trackLabel": "Digital Forensics",
      "trackShort": "FORENSICS",
      "accent": "#34d399",
      "difficulty": "ELITE",
      "xp": 500,
      "title": "Credential-Dumping Artifact Discovery (`lsass_dump.dmp`)",
      "prompt": "Run \"mem-inspect filescan\". Identify the exact suspicious dump filename found in `C:\\Windows\\Temp\\` indicating LSASS memory credential harvesting. Submit `FS{CRED_DUMP_<FILENAME>}`.",
      "hint": "Filename: lsass_dump.dmp -> FS{CRED_DUMP_LSASS_DUMP.DMP}.",
      "toolCmd": "mem-inspect filescan",
      "lesson": "Monitoring `OpenProcess` access to `lsass.exe` and `.dmp` files under `\\Windows\\Temp` catches credential dumping rapidly.",
      "answers": [
        "fs{cred_dump_lsass_dump.dmp}",
        "lsass_dump.dmp"
      ]
    },
    {
      "num": 40,
      "id": "PRO-40",
      "trackKey": "digital-forensics",
      "trackLabel": "Digital Forensics",
      "trackShort": "FORENSICS",
      "accent": "#34d399",
      "difficulty": "ELITE",
      "xp": 550,
      "title": "Courtroom Chain-of-Custody Evidence Seal",
      "prompt": "Compute the SHA-256 chain-of-custody digest of `CORP-DC01:PID4788:198.51.100.244` using \"hash CORP-DC01:PID4788:198.51.100.244\" and submit the first 12 hex chars as `FS{DFIR_<12HEX>}`.",
      "hint": "Run: hash CORP-DC01:PID4788:198.51.100.244 -> first 12 hex = a122e04e47ad.",
      "toolCmd": "hash CORP-DC01:PID4788:198.51.100.244",
      "lesson": "Every forensic artifact submitted to CERT or law enforcement must carry a verifiable SHA-256 digest proving zero tampering since acquisition.",
      "answers": [
        "fs{dfir_a122e04e47ad}",
        "a122e04e47ad"
      ]
    },
    {
      "num": 41,
      "id": "PRO-41",
      "trackKey": "cryptography",
      "trackLabel": "Cryptography",
      "trackShort": "CRYPTO",
      "accent": "#c084fc",
      "difficulty": "MEDIUM",
      "xp": 300,
      "title": "Small-Prime RSA Totient & Private Key Recovery",
      "prompt": "Run \"crypto-lab rsa-small\". Given `n = 3233` (`p=61, q=53`) and `e = 17`, verify Euler's totient `phi(n) = (p-1)(q-1)` and modular inverse `d = e^-1 mod phi(n)`. Submit `FS{RSA_PHI_<PHI>_D_<D>}`.",
      "hint": "phi(3233) = 60*52 = 3120; 17*2753 = 46801 = 15*3120 + 1 -> FS{RSA_PHI_3120_D_2753}.",
      "toolCmd": "crypto-lab rsa-small",
      "lesson": "RSA security relies on factoring `n` being infeasible; 2048+ bit randomly generated primes with proper OAEP padding are mandatory in production.",
      "answers": [
        "fs{rsa_phi_3120_d_2753}",
        "2753"
      ]
    },
    {
      "num": 42,
      "id": "PRO-42",
      "trackKey": "cryptography",
      "trackLabel": "Cryptography",
      "trackShort": "CRYPTO",
      "accent": "#c084fc",
      "difficulty": "MEDIUM",
      "xp": 300,
      "title": "AES-ECB Deterministic Block-Leakage Audit",
      "prompt": "Run \"crypto-lab ecb-blocks\". Which two ciphertext block indices (`BLK0..BLK3`) are identical, proving deterministic ECB mode leaked plaintext structure? Submit `FS{ECB_DUP_BLK<A>_BLK<B>}`.",
      "hint": "BLK0 and BLK2 are identical (9a7f11c0...) -> FS{ECB_DUP_BLK0_BLK2}.",
      "toolCmd": "crypto-lab ecb-blocks",
      "lesson": "Never use AES-ECB for multi-block data (famous ECB Penguin leak) — always choose authenticated encryption (AES-256-GCM or ChaCha20-Poly1305).",
      "answers": [
        "fs{ecb_dup_blk0_blk2}",
        "blk0_blk2"
      ]
    },
    {
      "num": 43,
      "id": "PRO-43",
      "trackKey": "cryptography",
      "trackLabel": "Cryptography",
      "trackShort": "CRYPTO",
      "accent": "#c084fc",
      "difficulty": "HARD",
      "xp": 400,
      "title": "AES-CTR Nonce-Reuse Keystream Cancellation (Many-Time Pad)",
      "prompt": "Run \"crypto-lab ctr-reuse\". Two messages share the same CTR keystream. Given `P1 = \"ADMIN_OK\"` and `C1 XOR C2` (hex), XOR `P1` with `C1 XOR C2` byte-by-byte to recover 8-char `P2`, then submit `FS{<P2>}`.",
      "hint": "ASCII(\"A\")=0x41 XOR 0x02 = 0x43 (\"C\")... full recovered plaintext P2 is CTR_FAIL -> FS{CTR_FAIL}.",
      "toolCmd": "crypto-lab ctr-reuse",
      "lesson": "Reusing a nonce in CTR, ChaCha20, or GCM completely breaks confidentiality (`C1 XOR C2 = P1 XOR P2`) and breaks GHASH authentication in GCM.",
      "answers": [
        "fs{ctr_fail}",
        "ctr_fail"
      ]
    },
    {
      "num": 44,
      "id": "PRO-44",
      "trackKey": "cryptography",
      "trackLabel": "Cryptography",
      "trackShort": "CRYPTO",
      "accent": "#c084fc",
      "difficulty": "HARD",
      "xp": 400,
      "title": "Insecure LCG PRNG Token Prediction",
      "prompt": "Run \"crypto-lab lcg-prng\". Predict the next password-reset token `X_4 = (11 * X_3 + 7) mod 1000` where `X_3 = 31`. Submit `FS{LCG_<X4>}`.",
      "hint": "(11 * 31) + 7 = 341 + 7 = 348 -> FS{LCG_348}.",
      "toolCmd": "crypto-lab lcg-prng",
      "lesson": "Linear Congruential Generators (`Math.random()`, `rand()`) are trivially predictable — security tokens MUST come from a CSPRNG (`crypto.getRandomValues` / `/dev/urandom`).",
      "answers": [
        "fs{lcg_348}",
        "348"
      ]
    },
    {
      "num": 45,
      "id": "PRO-45",
      "trackKey": "cryptography",
      "trackLabel": "Cryptography",
      "trackShort": "CRYPTO",
      "accent": "#c084fc",
      "difficulty": "HARD",
      "xp": 400,
      "title": "Diffie-Hellman Shared Secret Derivation",
      "prompt": "Run \"crypto-lab dh-params\". With `p=23, g=5, A=8 (a=6), B=19 (b=15)`, compute the exact shared secret `S = B^a mod 23` and submit `FS{DH_SECRET_<S>}`.",
      "hint": "19 ≡ -4 (mod 23); (-4)^6 = 4096; 4096 = 178*23 + 2 -> S = 2 -> FS{DH_SECRET_2}.",
      "toolCmd": "crypto-lab dh-params",
      "lesson": "Real TLS uses 256-bit elliptic-curve Diffie-Hellman (X25519 / P-256) with ephemeral keys for Perfect Forward Secrecy.",
      "answers": [
        "fs{dh_secret_2}",
        "2"
      ]
    },
    {
      "num": 46,
      "id": "PRO-46",
      "trackKey": "cryptography",
      "trackLabel": "Cryptography",
      "trackShort": "CRYPTO",
      "accent": "#c084fc",
      "difficulty": "HARD",
      "xp": 400,
      "title": "Polyalphabetic Vigenere Decryption via Built-In Codec",
      "prompt": "Run \"crypto-lab vigenere-crib\". Decrypt `Ciphertext2` using key `AEGIS` right inside TTY0 with \"vigenere-dec AEGIS <ciphertext>\" and submit the flag.",
      "hint": "Run: crypto-lab vigenere-crib -> copy Ciphertext2 -> vigenere-dec AEGIS <Ciphertext2> -> FS{VIGENERE_BROKEN}.",
      "toolCmd": "crypto-lab vigenere-crib",
      "lesson": "Short repeating keys leak their period through Index of Coincidence & Kasiski examination, reducing polyalphabetic ciphers to simple Caesar shifts.",
      "answers": [
        "fs{vigenere_broken}",
        "vigenere_broken"
      ]
    },
    {
      "num": 47,
      "id": "PRO-47",
      "trackKey": "cryptography",
      "trackLabel": "Cryptography",
      "trackShort": "CRYPTO",
      "accent": "#c084fc",
      "difficulty": "HARD",
      "xp": 450,
      "title": "256-Key Single-Byte XOR Automated Frequency Break",
      "prompt": "Crack this key-unknown XOR ciphertext without a hint: \"3b2e0625322f223f2f28293822363824224a3900\". Open \"codec\" (XOR Brute 256) or test keys until crisp English/FS{...} appears!",
      "hint": "Paste the hex into Codec Lab (\"codec\") and click \"XOR Brute 256\" (Key = 0x7D -> FS{XOR_BRUTE_KEY_7D}).",
      "toolCmd": "codec",
      "lesson": "Single-byte XOR has only 256 possible keys — automated frequency scoring recovers the plaintext instantaneously.",
      "answers": [
        "fs{xor_brute_key_7d}",
        "xor_brute_key_7d"
      ]
    },
    {
      "num": 48,
      "id": "PRO-48",
      "trackKey": "cryptography",
      "trackLabel": "Cryptography",
      "trackShort": "CRYPTO",
      "accent": "#c084fc",
      "difficulty": "HARD",
      "xp": 450,
      "title": "Multi-Layer Base32 -> Hex -> ASCII Cryptographic Unwrap",
      "prompt": "Identify the encoding alphabet and unwrap this armored blob via \"codec\" (Base32 Dec): \"IZJXWQSBKNCTGMS7JRAVSRKSL5HUW7I\". Submit the recovered flag.",
      "hint": "Alphabet A-Z + 2-7 is RFC 4648 Base32. Open \"codec\", paste \"IZJXWQSBKNCTGMS7JRAVSRKSL5HUW7I\", click \"Base32 Dec\" -> FS{BASE32_LAYER_OK}.",
      "toolCmd": "codec",
      "lesson": "Always inspect character alphabets (A-Z2-7 = Base32, 0-9A-F = Hex, base58 omits 0OIl) to identify encoding layers instantly.",
      "answers": [
        "fs{base32_layer_ok}",
        "base32_layer_ok"
      ]
    },
    {
      "num": 49,
      "id": "PRO-49",
      "trackKey": "cryptography",
      "trackLabel": "Cryptography",
      "trackShort": "CRYPTO",
      "accent": "#c084fc",
      "difficulty": "ELITE",
      "xp": 500,
      "title": "HMAC-SHA256 Immunity to Length-Extension Attacks",
      "prompt": "Run \"crypto-lab hmac-verify\". Compute `hmac FS_LAB_KEY PRO_CRYPTO_49` right inside TTY0 and submit the first 12 hex characters as `FS{HMAC_<12HEX>}`.",
      "hint": "Run: hmac FS_LAB_KEY PRO_CRYPTO_49 -> first 12 hex = ab5e54728339.",
      "toolCmd": "hmac FS_LAB_KEY PRO_CRYPTO_49",
      "lesson": "Merkle-Damgård hashes like SHA-256 allow length-extension on `H(key || msg)` — nested `HMAC(key, msg)` eliminates this vulnerability completely.",
      "answers": [
        "fs{hmac_ab5e54728339}",
        "ab5e54728339"
      ]
    },
    {
      "num": 50,
      "id": "PRO-50",
      "trackKey": "cryptography",
      "trackLabel": "Cryptography",
      "trackShort": "CRYPTO",
      "accent": "#c084fc",
      "difficulty": "ELITE",
      "xp": 550,
      "title": "Triple-Stage Cipher Chain (Hex -> Reverse -> Base64)",
      "prompt": "Unwrap this 3-layer competition cipher in strict LIFO order (Hex -> Reverse -> Base64): \"3d3d516659564555423956524d42565353523158505246555a4a3151374e6c52\".",
      "hint": "Run hex2txt -> rev -> b64dec on the hex payload -> FS{CRYPTO_TRIPLE_APEX}.",
      "toolCmd": "codec",
      "lesson": "Systematic LIFO layer identification (even hex -> reversed Base64 padding `=` at start -> UTF-8 flag) conquers nested obfuscation reliably.",
      "answers": [
        "fs{crypto_triple_apex}",
        "crypto_triple_apex"
      ]
    },
    {
      "num": 51,
      "id": "PRO-51",
      "trackKey": "offensive-security",
      "trackLabel": "Offensive Security (Authorized Lab)",
      "trackShort": "APPSEC LAB",
      "accent": "#fb923c",
      "difficulty": "MEDIUM",
      "xp": 300,
      "title": "Authorized Code Audit: SQL Injection Sink & Parameterization (CWE-89)",
      "prompt": "Run \"lab-audit sqli-audit\" against sandbox target `10.88.20.11`. Review the vulnerable query concatenation, verify the parameterized fix, and decode the Base64 `Audit Token` with \"b64dec\".",
      "hint": "Run: lab-audit sqli-audit -> b64dec <Audit Token> -> FS{CWE89_PARAM_BIND_FIX}.",
      "toolCmd": "lab-audit sqli-audit",
      "lesson": "String concatenation mixes untrusted data into SQL syntax; prepared statements separate query structure from user parameters permanently.",
      "answers": [
        "fs{cwe89_param_bind_fix}",
        "cwe89_param_bind_fix"
      ]
    },
    {
      "num": 52,
      "id": "PRO-52",
      "trackKey": "offensive-security",
      "trackLabel": "Offensive Security (Authorized Lab)",
      "trackShort": "APPSEC LAB",
      "accent": "#fb923c",
      "difficulty": "MEDIUM",
      "xp": 350,
      "title": "Authorized AppSec Audit: Server-Side Template Injection (CWE-1336)",
      "prompt": "Run \"lab-audit ssti-audit\" against `10.88.20.12`. Inspect why `render_template_string()` with concatenated input creates SSTI, and decode the hex `Audit Token` with \"hex2txt\".",
      "hint": "Run: lab-audit ssti-audit -> hex2txt <Audit Token> -> FS{CWE1336_NO_SSTI_EVAL}.",
      "toolCmd": "lab-audit ssti-audit",
      "lesson": "Never pass user-supplied strings directly as template source; always render static template files with autoescaped variables.",
      "answers": [
        "fs{cwe1336_no_ssti_eval}",
        "cwe1336_no_ssti_eval"
      ]
    },
    {
      "num": 53,
      "id": "PRO-53",
      "trackKey": "offensive-security",
      "trackLabel": "Offensive Security (Authorized Lab)",
      "trackShort": "APPSEC LAB",
      "accent": "#fb923c",
      "difficulty": "MEDIUM",
      "xp": 350,
      "title": "Authorized API Audit: Broken Object Level Authorization (OWASP API1)",
      "prompt": "Run \"lab-audit bola-audit\" against `10.88.20.13`. Inspect the cross-tenant response leaked when `user_id=102` requested `record_id=9004` (`owner_user_id=108`) and submit the leaked token.",
      "hint": "Read secret_note in lab-audit bola-audit -> FS{OWASP_API1_BOLA_LOCK}.",
      "toolCmd": "lab-audit bola-audit",
      "lesson": "Every API endpoint fetching by object ID MUST verify `object.ownerId === authenticatedUser.id` on the server side.",
      "answers": [
        "fs{owasp_api1_bola_lock}",
        "owasp_api1_bola_lock"
      ]
    },
    {
      "num": 54,
      "id": "PRO-54",
      "trackKey": "offensive-security",
      "trackLabel": "Offensive Security (Authorized Lab)",
      "trackShort": "APPSEC LAB",
      "accent": "#fb923c",
      "difficulty": "HARD",
      "xp": 400,
      "title": "Authorized Auth Audit: JWT `kid` Header Path Traversal",
      "prompt": "Run \"lab-audit jwt-kid\" against `10.88.20.14`. Analyze how an unsanitized JWT `kid` header traversing to `/dev/null` collapses HMAC signature security, and submit the verified `Audit Token`.",
      "hint": "Read Audit Token in lab-audit jwt-kid -> FS{JWT_KID_ALLOWLIST_ONLY}.",
      "toolCmd": "lab-audit jwt-kid",
      "lesson": "Treat JWT header fields (`alg`, `kid`, `jku`) as untrusted input — map `kid` strictly against an in-memory key-ID allowlist.",
      "answers": [
        "fs{jwt_kid_allowlist_only}",
        "jwt_kid_allowlist_only"
      ]
    },
    {
      "num": 55,
      "id": "PRO-55",
      "trackKey": "offensive-security",
      "trackLabel": "Offensive Security (Authorized Lab)",
      "trackShort": "APPSEC LAB",
      "accent": "#fb923c",
      "difficulty": "HARD",
      "xp": 400,
      "title": "Authorized Cloud Audit: SSRF Decimal-IP & Redirect Bypass",
      "prompt": "Run \"lab-audit ssrf-parser\" against `10.88.20.15`. Verify why `2130706433` equals `127.0.0.1` (`(127<<24)+1`) bypassing naive string checks, and submit the `Audit Token`.",
      "hint": "Read Audit Token in lab-audit ssrf-parser -> FS{SSRF_CANONICAL_CIDR_DENY}.",
      "toolCmd": "lab-audit ssrf-parser",
      "lesson": "SSRF defenses must validate resolved canonical IP integers against private/link-local CIDRs AND enforce IMDSv2 hop-limit=1.",
      "answers": [
        "fs{ssrf_canonical_cidr_deny}",
        "ssrf_canonical_cidr_deny"
      ]
    },
    {
      "num": 56,
      "id": "PRO-56",
      "trackKey": "offensive-security",
      "trackLabel": "Offensive Security (Authorized Lab)",
      "trackShort": "APPSEC LAB",
      "accent": "#fb923c",
      "difficulty": "HARD",
      "xp": 450,
      "title": "Authorized Concurrency Audit: TOCTOU Balance Race Condition (CWE-367)",
      "prompt": "Run \"lab-audit race-toctou\" against `10.88.20.16`. Inspect the non-atomic check-then-debit wallet bug and submit the verified `Audit Token`.",
      "hint": "Read Audit Token in lab-audit race-toctou -> FS{CWE367_ATOMIC_TX_LOCK}.",
      "toolCmd": "lab-audit race-toctou",
      "lesson": "Financial state transitions must use single atomic conditional SQL updates or row-level `SELECT ... FOR UPDATE` locks.",
      "answers": [
        "fs{cwe367_atomic_tx_lock}",
        "cwe367_atomic_tx_lock"
      ]
    },
    {
      "num": 57,
      "id": "PRO-57",
      "trackKey": "offensive-security",
      "trackLabel": "Offensive Security (Authorized Lab)",
      "trackShort": "APPSEC LAB",
      "accent": "#fb923c",
      "difficulty": "HARD",
      "xp": 450,
      "title": "Authorized Web Audit: Permissive CORS Origin Reflection + Credentials",
      "prompt": "Run \"lab-audit cors-oauth\" against `10.88.20.17`. Audit the reflected `Access-Control-Allow-Origin` combined with `Credentials: true` and submit the `Audit Token`.",
      "hint": "Read Audit Token in lab-audit cors-oauth -> FS{CORS_EXACT_ORIGIN_ONLY}.",
      "toolCmd": "lab-audit cors-oauth",
      "lesson": "Reflecting untrusted `Origin` headers with `Access-Control-Allow-Credentials: true` completely disables Same-Origin Policy protection.",
      "answers": [
        "fs{cors_exact_origin_only}",
        "cors_exact_origin_only"
      ]
    },
    {
      "num": 58,
      "id": "PRO-58",
      "trackKey": "offensive-security",
      "trackLabel": "Offensive Security (Authorized Lab)",
      "trackShort": "APPSEC LAB",
      "accent": "#fb923c",
      "difficulty": "HARD",
      "xp": 450,
      "title": "Authorized Linux Privesc Audit: Dangerous `cap_setuid` Capability",
      "prompt": "Run \"lab-audit linux-caps\" against `10.88.20.18`. Identify the dangerous POSIX capability on `/usr/bin/python3.11` and submit the remediation `Audit Token`.",
      "hint": "Read Audit Token in lab-audit linux-caps -> FS{STRIP_CAP_SETUID_ROOT}.",
      "toolCmd": "lab-audit linux-caps",
      "lesson": "Audit Linux capabilities regularly (`getcap -r /`) — `cap_setuid`, `cap_dac_override`, and `cap_sys_admin` on interpreters equate to root.",
      "answers": [
        "fs{strip_cap_setuid_root}",
        "strip_cap_setuid_root"
      ]
    },
    {
      "num": 59,
      "id": "PRO-59",
      "trackKey": "offensive-security",
      "trackLabel": "Offensive Security (Authorized Lab)",
      "trackShort": "APPSEC LAB",
      "accent": "#fb923c",
      "difficulty": "ELITE",
      "xp": 500,
      "title": "Authorized Identity Audit: Kerberos Weak RC4 SPN Hardening (T1558.003)",
      "prompt": "Run \"lab-audit ad-kerberos\" against `10.88.20.19`. Review the stale service principal using RC4 encryption and submit the hardening `Audit Token`.",
      "hint": "Read Audit Token in lab-audit ad-kerberos -> FS{GMSA_AES256_NO_RC4}.",
      "toolCmd": "lab-audit ad-kerberos",
      "lesson": "Migrating service accounts to Group Managed Service Accounts (gMSA) with AES-256 neutralizes offline TGS ticket cracking.",
      "answers": [
        "fs{gmsa_aes256_no_rc4}",
        "gmsa_aes256_no_rc4"
      ]
    },
    {
      "num": 60,
      "id": "PRO-60",
      "trackKey": "offensive-security",
      "trackLabel": "Offensive Security (Authorized Lab)",
      "trackShort": "APPSEC LAB",
      "accent": "#fb923c",
      "difficulty": "ELITE",
      "xp": 550,
      "title": "Authorized Parser Audit: XML External Entity (XXE, CWE-611) Lockdown",
      "prompt": "Run \"lab-audit xxe-parser\" against `10.88.20.20`. Inspect the unsafe libxml2 entity-resolution flags and submit the verified `Audit Token`.",
      "hint": "Read Audit Token in lab-audit xxe-parser -> FS{CWE611_DISABLE_DTD_XXE}.",
      "toolCmd": "lab-audit xxe-parser",
      "lesson": "Always disable DTD processing and external entity resolution in XML parsers — or migrate ingestion APIs to strict JSON schemas.",
      "answers": [
        "fs{cwe611_disable_dtd_xxe}",
        "cwe611_disable_dtd_xxe"
      ]
    },
    {
      "num": 61,
      "id": "PRO-61",
      "trackKey": "osint",
      "trackLabel": "OSINT",
      "trackShort": "OSINT",
      "accent": "#2dd4bf",
      "difficulty": "MEDIUM",
      "xp": 300,
      "title": "Passive DNS Origin IP Unmasking Behind CDN Proxy",
      "prompt": "Run \"osint-pivot phantom-cdn.fs.local\". Find the historical pre-CDN origin IPv4 in Passive DNS history (`2026-11`), then pivot on its ASN (`osint-pivot AS64512`) to recover the Attribution Flag.",
      "hint": "Run: osint-pivot phantom-cdn.fs.local -> osint-pivot AS64512 -> FS{OSINT_ASN64512_ORIGIN_88}.",
      "toolCmd": "osint-pivot phantom-cdn.fs.local",
      "lesson": "Historical passive DNS records frequently reveal origin IPs left exposed before a site moved behind a CDN proxy — defenders must rotate origin IPs after onboarding.",
      "answers": [
        "fs{osint_asn64512_origin_88}",
        "osint_asn64512_origin_88"
      ]
    },
    {
      "num": 62,
      "id": "PRO-62",
      "trackKey": "osint",
      "trackLabel": "OSINT",
      "trackShort": "OSINT",
      "accent": "#2dd4bf",
      "difficulty": "MEDIUM",
      "xp": 300,
      "title": "Certificate Transparency SAN Infrastructure Discovery",
      "prompt": "Run \"osint-pivot phantom-cdn.fs.local\". Identify the second internal staging subdomain leaked inside the TLS Certificate Transparency SAN list (`api-origin-...`). Submit `FS{SAN_<SUBDOMAIN>}`.",
      "hint": "TLS CT Log SANs lists api-origin-88.fs.local -> FS{SAN_API-ORIGIN-88.FS.LOCAL}.",
      "toolCmd": "osint-pivot phantom-cdn.fs.local",
      "lesson": "Public Certificate Transparency logs expose every TLS certificate ever issued — defenders must audit CT logs to spot rogue subdomains and accidental internal host leaks.",
      "answers": [
        "fs{san_api-origin-88.fs.local}",
        "api-origin-88.fs.local"
      ]
    },
    {
      "num": 63,
      "id": "PRO-63",
      "trackKey": "osint",
      "trackLabel": "OSINT",
      "trackShort": "OSINT",
      "accent": "#2dd4bf",
      "difficulty": "MEDIUM",
      "xp": 350,
      "title": "SOA Contact -> Git Commit -> GPG Key Attribution Pivot",
      "prompt": "Start at \"osint-pivot phantom-cdn.fs.local\", grab the SOA email (`ops-admin-77@proton-lab.invalid`), and pivot with \"osint-pivot ops-admin-77@proton-lab.invalid\" to extract the Git/GPG Attribution Flag.",
      "hint": "Run: osint-pivot ops-admin-77@proton-lab.invalid -> FS{OSINT_GPG_PIVOT_199}.",
      "toolCmd": "osint-pivot ops-admin-77@proton-lab.invalid",
      "lesson": "Correlating DNS SOA contacts, Git commit metadata, and GPG key UIDs chains disparate threat-actor accounts into one verifiable investigation graph.",
      "answers": [
        "fs{osint_gpg_pivot_199}",
        "osint_gpg_pivot_199"
      ]
    },
    {
      "num": 64,
      "id": "PRO-64",
      "trackKey": "osint",
      "trackLabel": "OSINT",
      "trackShort": "OSINT",
      "accent": "#2dd4bf",
      "difficulty": "HARD",
      "xp": 400,
      "title": "EXIF + Solar Azimuth Geolocation Verification",
      "prompt": "Run \"osint-pivot exif-tower.jpg\". Cross-verify the camera DMS coordinates, landmark bearing, and solar shadow check to submit the `Geolocation Flag`.",
      "hint": "Read Geolocation Flag in osint-pivot exif-tower.jpg -> FS{OSINT_GEO_MANILA_1458}.",
      "toolCmd": "osint-pivot exif-tower.jpg",
      "lesson": "Combining EXIF timestamps with solar azimuth shadow validation verifies whether an OSINT photo is authentic or manipulated.",
      "answers": [
        "fs{osint_geo_manila_1458}",
        "osint_geo_manila_1458"
      ]
    },
    {
      "num": 65,
      "id": "PRO-65",
      "trackKey": "osint",
      "trackLabel": "OSINT",
      "trackShort": "OSINT",
      "accent": "#2dd4bf",
      "difficulty": "HARD",
      "xp": 400,
      "title": "Threat Paste IOC & Handle Clustering Pivot",
      "prompt": "Run \"osint-pivot paste-ioc-404\". Decode the Base64 `Encoded Dropper URL` field with \"b64dec\" to reveal the clustered threat-actor handle flag.",
      "hint": "Run: osint-pivot paste-ioc-404 -> b64dec <blob> -> FS{OSINT_CLUSTER_ZEROGRID99}.",
      "toolCmd": "osint-pivot paste-ioc-404",
      "lesson": "Reused Telegram bot IDs, wallet addresses, and unique developer handles link anonymous threat pastes across platforms cleanly.",
      "answers": [
        "fs{osint_cluster_zerogrid99}",
        "osint_cluster_zerogrid99"
      ]
    },
    {
      "num": 66,
      "id": "PRO-66",
      "trackKey": "osint",
      "trackLabel": "OSINT",
      "trackShort": "OSINT",
      "accent": "#2dd4bf",
      "difficulty": "HARD",
      "xp": 400,
      "title": "BGP Upstream Transit & IXP Peering Analysis",
      "prompt": "Run \"osint-pivot AS64512\". Identify the exact Upstream Transit ASN and IXP peering facility hosting the bulletproof infrastructure. Submit `FS{IXP_<FACILITY>}`.",
      "hint": "Upstream Transit lists IXP: EQUINIX-SG1 -> FS{IXP_EQUINIX-SG1}.",
      "toolCmd": "osint-pivot AS64512",
      "lesson": "Mapping upstream transit providers and IXP peering lets CERT teams escalate abuse takedowns when downstream bulletproof hosts ignore reports.",
      "answers": [
        "fs{ixp_equinix-sg1}",
        "equinix-sg1"
      ]
    },
    {
      "num": 67,
      "id": "PRO-67",
      "trackKey": "osint",
      "trackLabel": "OSINT",
      "trackShort": "OSINT",
      "accent": "#2dd4bf",
      "difficulty": "HARD",
      "xp": 450,
      "title": "GPG Signing Key Fingerprint Extraction",
      "prompt": "Run \"osint-pivot ops-admin-77@proton-lab.invalid\". Extract the exact `GPG Signing Key ID` (`0x...`) linking the Git repository to the hidden alias. Submit `FS{GPG_<KEYID>}`.",
      "hint": "GPG Signing Key ID is 0x99A4C21E88F0B312 -> FS{GPG_0X99A4C21E88F0B312}.",
      "toolCmd": "osint-pivot ops-admin-77@proton-lab.invalid",
      "lesson": "PGP/GPG key servers and Git commit signatures persist even after an operator deletes accounts or rotates handles.",
      "answers": [
        "fs{gpg_0x99a4c21e88f0b312}",
        "0x99a4c21e88f0b312"
      ]
    },
    {
      "num": 68,
      "id": "PRO-68",
      "trackKey": "osint",
      "trackLabel": "OSINT",
      "trackShort": "OSINT",
      "accent": "#2dd4bf",
      "difficulty": "HARD",
      "xp": 450,
      "title": "Lab DNS TXT & SPF Infrastructure Audit",
      "prompt": "Run \"dig mirage.fs.local\" in the OSINT lab to inspect authorized DNS records, then cross-check with \"tls-cert mirage.fs.local\" and submit `FS{OSINT_DNS_TLS_VERIFIED}`.",
      "hint": "Run \"dig mirage.fs.local\" and \"tls-cert mirage.fs.local\", then submit FS{OSINT_DNS_TLS_VERIFIED}.",
      "toolCmd": "dig mirage.fs.local",
      "lesson": "Pairing passive DNS enumeration with TLS SAN inspection maps an organization's full external attack surface without touching target servers.",
      "answers": [
        "fs{osint_dns_tls_verified}"
      ]
    },
    {
      "num": 69,
      "id": "PRO-69",
      "trackKey": "osint",
      "trackLabel": "OSINT",
      "trackShort": "OSINT",
      "accent": "#2dd4bf",
      "difficulty": "ELITE",
      "xp": 500,
      "title": "Cross-Domain TLS Certificate SHA-1 Cluster Pivot",
      "prompt": "Run \"osint-pivot AS64512\". Extract the shared TLS certificate SHA-1 prefix (`7a8b9c0d1e2f`) linking all 4 lookalike banking domains on `198.51.100.88`. Submit `FS{CERT_CLUSTER_<SHA1>}`.",
      "hint": "Co-Hosted C2 Clusters lists SHA1 7a8b9c0d1e2f -> FS{CERT_CLUSTER_7A8B9C0D1E2F}.",
      "toolCmd": "osint-pivot AS64512",
      "lesson": "Phishing kits frequently reuse identical TLS certificate fingerprints or favicon hashes across dozens of domains, enabling instant bulk blocking.",
      "answers": [
        "fs{cert_cluster_7a8b9c0d1e2f}",
        "7a8b9c0d1e2f"
      ]
    },
    {
      "num": 70,
      "id": "PRO-70",
      "trackKey": "osint",
      "trackLabel": "OSINT",
      "trackShort": "OSINT",
      "accent": "#2dd4bf",
      "difficulty": "ELITE",
      "xp": 550,
      "title": "Multi-Hop OSINT Evidence Correlation Hash",
      "prompt": "Correlate all 3 pivots (`AS64512:198.51.100.88:ZeroGrid99`) by computing `hash AS64512:198.51.100.88:ZeroGrid99` and submitting the first 10 hex characters as `FS{OSINT10_<10HEX>}`.",
      "hint": "Run: hash AS64512:198.51.100.88:ZeroGrid99 -> first 10 hex = 4b56a73bbb.",
      "toolCmd": "hash AS64512:198.51.100.88:ZeroGrid99",
      "lesson": "Structured, hashed IOC packages turn multi-hop OSINT discoveries into actionable intelligence ready for CERT coordination.",
      "answers": [
        "fs{osint10_4b56a73bbb}",
        "4b56a73bbb"
      ]
    },
    {
      "num": 71,
      "id": "PRO-71",
      "trackKey": "creative-analytical",
      "trackLabel": "Creative & Analytical",
      "trackShort": "ANALYTICAL",
      "accent": "#fbbf24",
      "difficulty": "MEDIUM",
      "xp": 300,
      "title": "Finite State Machine Shortest-Path Vault Unlock",
      "prompt": "Run \"logic-lab fsm-vault\". Trace the state transitions from `S0` to accepting state `S4` and find the alphabetically FIRST 3-letter unlock sequence. Submit `FS{FSM_<3LETTERS>}`.",
      "hint": "S0-(A)->S1-(B)->S3-(C)->S4 gives \"ABC\" (vs S0->S2->S3->S4 = \"BCC\"). Alphabetically first is ABC -> FS{FSM_ABC}.",
      "toolCmd": "logic-lab fsm-vault",
      "lesson": "Modeling software protocols and authentication flows as Finite State Machines exposes hidden transitions and shortest unlock/bypass paths.",
      "answers": [
        "fs{fsm_abc}",
        "abc"
      ]
    },
    {
      "num": 72,
      "id": "PRO-72",
      "trackKey": "creative-analytical",
      "trackLabel": "Creative & Analytical",
      "trackShort": "ANALYTICAL",
      "accent": "#fbbf24",
      "difficulty": "MEDIUM",
      "xp": 350,
      "title": "Weighted Directed Graph Shortest-Path Cipher Route",
      "prompt": "Run \"logic-lab graph-cipher\". Find the minimum-cost path from `START` to `END` using Dijkstra's algorithm, concatenate its edge letters + total numeric cost, and submit `FS{PATH_<LETTERS>_<COST>}`.",
      "hint": "START->B(2,R) -> A(1,O) -> C(2,E) -> END(3,Y) = total cost 8, letters ROEY -> FS{PATH_ROEY_8}.",
      "toolCmd": "logic-lab graph-cipher",
      "lesson": "Graph shortest-path analysis powers everything from BGP routing diagnostics to Active Directory attack-path minimization (BloodHound defense).",
      "answers": [
        "fs{path_roey_8}",
        "roey_8"
      ]
    },
    {
      "num": 73,
      "id": "PRO-73",
      "trackKey": "creative-analytical",
      "trackLabel": "Creative & Analytical",
      "trackShort": "ANALYTICAL",
      "accent": "#fbbf24",
      "difficulty": "MEDIUM",
      "xp": 350,
      "title": "PNG+ZIP Polyglot File Magic-Offset Carving",
      "prompt": "Run \"logic-lab polyglot-hex\". Inspect where the PNG `IEND` trailer ends (`0x04A0`) and the embedded ZIP archive (`PK\\x03\\x04`) begins (`0x04A8`), then decode `stored_bytes_hex` via \"hex2txt\".",
      "hint": "Run: logic-lab polyglot-hex -> hex2txt <stored_bytes_hex> -> FS{POLYGLOT_PNG_ZIP_4A8}.",
      "toolCmd": "logic-lab polyglot-hex",
      "lesson": "Polyglot files satisfy two file parsers simultaneously — secure upload pipelines must re-encode uploaded images rather than trusting file extensions.",
      "answers": [
        "fs{polyglot_png_zip_4a8}",
        "polyglot_png_zip_4a8"
      ]
    },
    {
      "num": 74,
      "id": "PRO-74",
      "trackKey": "creative-analytical",
      "trackLabel": "Creative & Analytical",
      "trackShort": "ANALYTICAL",
      "accent": "#fbbf24",
      "difficulty": "HARD",
      "xp": 400,
      "title": "2D Even-Parity Bit-Flip Error Localization",
      "prompt": "Run \"logic-lab parity-matrix\". Identify the single 0-indexed `(row, col)` coordinate where BOTH row parity and column parity are odd, and submit `FS{PARITY_R<row>C<col>}`.",
      "hint": "Row 2 has sum 3 (odd) and Col 2 has sum 3 (odd) -> coordinate (2,2) -> FS{PARITY_R2C2}.",
      "toolCmd": "logic-lab parity-matrix",
      "lesson": "Parity checks and Hamming error-correcting codes underpin ECC server RAM, RAID fault tolerance, and network frame integrity.",
      "answers": [
        "fs{parity_r2c2}",
        "r2c2"
      ]
    },
    {
      "num": 75,
      "id": "PRO-75",
      "trackKey": "creative-analytical",
      "trackLabel": "Creative & Analytical",
      "trackShort": "ANALYTICAL",
      "accent": "#fbbf24",
      "difficulty": "HARD",
      "xp": 400,
      "title": "Chinese Remainder Theorem Multi-Modulus Vault",
      "prompt": "Run \"logic-lab crt-lock\". Solve for the smallest positive integer `X` where `X ≡ 2 (mod 3)`, `X ≡ 3 (mod 5)`, and `X ≡ 2 (mod 7)`. Submit `FS{CRT_X_<NUM>}`.",
      "hint": "23 mod 3 = 2, 23 mod 5 = 3, 23 mod 7 = 2 -> X = 23 -> FS{CRT_X_23}.",
      "toolCmd": "logic-lab crt-lock",
      "lesson": "The Chinese Remainder Theorem accelerates RSA decryption (RSA-CRT) and also enables Hastad's broadcast attack when `e=3` is misused without padding.",
      "answers": [
        "fs{crt_x_23}",
        "23"
      ]
    },
    {
      "num": 76,
      "id": "PRO-76",
      "trackKey": "creative-analytical",
      "trackLabel": "Creative & Analytical",
      "trackShort": "ANALYTICAL",
      "accent": "#fbbf24",
      "difficulty": "HARD",
      "xp": 450,
      "title": "Protocol State-Machine Sequence Anomaly Hunt",
      "prompt": "Run \"logic-lab proto-seq\". Identify which captured session skipped the mandatory `0x03 AUTH` handshake step and submit the exact anomaly flag.",
      "hint": "Session #102 jumped directly from 0x02 NONCE to 0x04 DATA -> FS{PROTO_102_SKIP_0X03}.",
      "toolCmd": "logic-lab proto-seq",
      "lesson": "State-machine bypasses in network and TLS implementations occur when servers accept post-auth frames without verifying prior handshake state.",
      "answers": [
        "fs{proto_102_skip_0x03}",
        "proto_102_skip_0x03"
      ]
    },
    {
      "num": 77,
      "id": "PRO-77",
      "trackKey": "creative-analytical",
      "trackLabel": "Creative & Analytical",
      "trackShort": "ANALYTICAL",
      "accent": "#fbbf24",
      "difficulty": "HARD",
      "xp": 450,
      "title": "Binary-to-ASCII Hidden Bitstream Extraction",
      "prompt": "Convert this 8-bit binary telemetry burst using \"bin2txt\": `01000110 01010011 01111011 01000010 01001001 01010100 01011111 00111000 01111101`. Submit the exact decoded flag.",
      "hint": "Run: bin2txt 01000110 01010011 01111011 01000010 01001001 01010100 01011111 00111000 01111101 -> FS{BIT_8}.",
      "toolCmd": "bin2txt 01000110 01010011 01111011 01000010 01001001 01010100 01011111 00111000 01111101",
      "lesson": "Low-level hardware protocols, covert timing channels, and stego bitplanes encode messages directly at the binary bit level.",
      "answers": [
        "fs{bit_8}",
        "bit_8"
      ]
    },
    {
      "num": 78,
      "id": "PRO-78",
      "trackKey": "creative-analytical",
      "trackLabel": "Creative & Analytical",
      "trackShort": "ANALYTICAL",
      "accent": "#fbbf24",
      "difficulty": "HARD",
      "xp": 450,
      "title": "Morse Telemetry Beacon Analytical Decoding",
      "prompt": "Decode this covert RF Morse distress beacon using Codec Lab (\"codec\" -> Morse Dec): `..-. ... -.-. --- -.. .` and submit `FS{MORSE_<WORD>}`.",
      "hint": "Morse decodes to \"FSCODE\" -> FS{MORSE_FSCODE}.",
      "toolCmd": "codec",
      "lesson": "Analytical CTF solvers recognize non-standard covert channels — from Morse audio spectrograms to DNS TTL timing patterns.",
      "answers": [
        "fs{morse_fscode}",
        "fscode"
      ]
    },
    {
      "num": 79,
      "id": "PRO-79",
      "trackKey": "creative-analytical",
      "trackLabel": "Creative & Analytical",
      "trackShort": "ANALYTICAL",
      "accent": "#fbbf24",
      "difficulty": "ELITE",
      "xp": 500,
      "title": "Stego Zero-Width Unicode + Atbash Mirror Deduction",
      "prompt": "A covert puzzle mirrored its alphabet with Atbash (A<->Z): \"UH{ZGYZHS_OLTRX}\". Invert it inside TTY0 using \"atbash UH{ZGYZHS_OLTRX}\" and submit the exact flag.",
      "hint": "Run: atbash UH{ZGYZHS_OLTRX} -> FS{ATBASH_LOGIC}.",
      "toolCmd": "atbash UH{ZGYZHS_OLTRX}",
      "lesson": "Combining creative encoding recognition with offline tooling solves composite analytical challenges cleanly.",
      "answers": [
        "fs{atbash_logic}",
        "atbash_logic"
      ]
    },
    {
      "num": 80,
      "id": "PRO-80",
      "trackKey": "creative-analytical",
      "trackLabel": "Creative & Analytical",
      "trackShort": "ANALYTICAL",
      "accent": "#fbbf24",
      "difficulty": "ELITE",
      "xp": 600,
      "title": "PRO COMPETITION GRANDMASTER SYNTHESIS (80/80 CAPSTONE)",
      "prompt": "Synthesize all 8 serious competition disciplines by computing `hmac FS_PRO_80 ALL_8_TRACKS_MASTERED` inside TTY0 and submitting the first 12 hex chars as `FS{PRO80_<12HEX>}`.",
      "hint": "Run: hmac FS_PRO_80 ALL_8_TRACKS_MASTERED -> first 12 hex = afe1c06777c9.",
      "toolCmd": "hmac FS_PRO_80 ALL_8_TRACKS_MASTERED",
      "lesson": "True competition-grade security engineers combine Reverse Engineering, Binary & Malware Analysis, Forensics, Crypto, Authorized AppSec Auditing, OSINT, and Creative Analytical Thinking into one unified skillset.",
      "answers": [
        "fs{pro80_afe1c06777c9}",
        "afe1c06777c9"
      ]
    }
  ],
  "labData": {
    "readelf": {
      "gatekeeper.elf": [
        "ELF Header: ELF64 x86-64 LSB executable (stripped, no debug_info)",
        "Entry point address:               0x4011a0",
        "Program Headers: LOAD (R E) 0x401000, LOAD (R W) 0x404000, GNU_STACK (RW - NX ENABLED)",
        "Section Headers:",
        "  [14] .text       PROGBITS  0x401060  size=0x410   flags=AX",
        "  [16] .rodata     PROGBITS  0x402000  size=0x180   flags=A   (enc_tbl: 76634b6275666f687f626f03004d)",
        "  [21] .got.plt    PROGBITS  0x404000  size=0x048   flags=WA  (Partial RELRO)",
        "  [24] .note.fs    NOTE      0x402190  size=0x024   desc=\"FS_BUILD_SEED=0x30\"",
        "Tip: XOR .rodata enc_tbl with FS_BUILD_SEED (0x30) using \"xor 0x30 <hex>\"!"
      ],
      "vault_daemon.elf": [
        "ELF Header: ELF64 x86-64 LSB PIE shared object (DYN)",
        "Entry point address:               0x1140",
        "DYNAMIC Relocations: RELRO=FULL (BIND_NOW), STACK_CANARY=FOUND (__stack_chk_fail), NX=ENABLED, PIE=ENABLED",
        "FORTIFY_SOURCE: __memcpy_chk, __snprintf_chk detected (Level 2)",
        "Vulnerable Symbol Note: custom_parse_len(uint16_t n) adds +4 before malloc(n) -> wraps at 0xFFFC (65532)!",
        "GOT Offset: puts@GOT = 0x3fa8 | free@GOT = 0x3fb0 | read_only_after_reloc = TRUE"
      ],
      "legacy_router.bin": [
        "ELF Header: ELF32 MIPS MSB executable (Big-Endian, statically linked)",
        "Security Audit: RELRO=NONE, STACK_CANARY=NONE, NX=DISABLED (GNU_STACK = RWE!), PIE=NO (fixed 0x00400000)",
        "Stack Frame (parse_packet): buf[64] at $fp-0x48 | saved $fp at $fp+0x00 | saved $ra at $fp+0x04",
        "Padding distance from buf[0] to saved $ra = 0x48 + 4 = 76 bytes (0x4c)",
        "Dangerous Imports: strcpy, sprintf, system"
      ],
      "pe_loader.exe": [
        "PE32+ (AMD64) Windows Subsystem: Console (3) | ImageBase: 0x0000000140000000",
        "DllCharacteristics: 0x8160 -> HIGH_ENTROPY_VA | DYNAMIC_BASE (ASLR) | NX_COMPAT (DEP) | TERMINAL_SERVER_AWARE",
        "Sections:",
        "  .text   VSize=0x04200  Entropy=6.12  Flags=RX",
        "  .rdata  VSize=0x01900  Entropy=5.04  Flags=R",
        "  .upx1   VSize=0x18800  Entropy=7.94  Flags=RWX  <-- PACKED RWX SECTION DETECTED!",
        "Timestamp: 2027-01-01 03:14:15 UTC | Imphash: 9f4c2a1b8e7d60543a210f9e8d7c6b5a"
      ],
      "vm_checker.elf": [
        "Custom Stack-VM Bytecode Disassembly (0x402400):",
        "  00: PUSH 0x46   ; \"F\"      | 02: PUSH 0x53   ; \"S\"      | 04: PUSH 0x7b   ; \"{\"",
        "  06: LOAD_STR \"73 67 6c 61 73 73\"  ; hex ASCII bytes",
        "  08: REV_TOP_STR                   ; reverses loaded string",
        "  0A: APPEND \"_vm9}\"",
        "  0C: CMP_INPUT                     ; compare with user key",
        "Hint: Decode hex \"73 67 6c 61 73 73\" -> reverse it -> wrap inside FS{..._vm9}!"
      ],
      "license_keygen.elf": [
        "Decompiled check_license(char *serial):",
        "  // Format: FS-XXXX-YYYY (12 chars)",
        "  // Rule 1: sum of ASCII digits of XXXX must equal 24, and XXXX is 4 identical digits.",
        "  // Rule 2: YYYY = (atoi(XXXX) / 2) + 101.",
        "  // Rule 3: Flag is FS{KEY_<XXXX>_<YYYY>}.",
        "Note: Pure arithmetic keygen verification — zero brute force needed!"
      ]
    },
    "malware": {
      "sample_dropper.meta": [
        "=== [SAFE STATIC SANDBOX REPORT // sample_dropper.meta (NON-EXECUTABLE)] ===",
        "File Type      : PowerShell Script (Obfuscated Base64 UTF-8 Stage-1)",
        "SHA-256        : e4b8a1c903f5d721889a7012c44f00b2d198a3c4e5f60718293a4b5c6d7e8f90",
        "Encoded Blob   : QzJfVVJJPWh0dHBzOi8vdGVsZW1ldHJ5LXN5bmMuaW52YWxpZC9hcGkvdjIvY2hlY2tpbj90YWc9RlN7U1RBVElDX1BTMV9VTlBBQ0tFRH0=",
        "Mutex Created  : Global\\FS_SYNTH_MUTEX_7741",
        "Persistence    : HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run\\UpdaterSvc",
        "MITRE ATT&CK   : T1059.001 (PowerShell), T1027 (Obfuscated Files), T1547.001 (Run Keys)"
      ],
      "sample_beacon.meta": [
        "=== [SAFE STATIC SANDBOX REPORT // sample_beacon.meta (NON-EXECUTABLE)] ===",
        "File Type      : ELF64 Static Stripped Implant (Synthetic Training Artifact)",
        "Entropy        : .text=6.21 | .rodata=7.89 (High entropy config blob!)",
        "Config XOR Key : 0x5A (single-byte static key at offset 0x1040)",
        "Config BlobHex : 1c0921196805181f1b19151405191c1d056f1b27",
        "Network Trace  : DNS TXT poll every 60s -> c2-node.fs-lab.invalid (198.51.100.77:8443)",
        "JA3 Fingerprint: 72a589da586844d7f0818ce684948eea"
      ],
      "sample_packer.meta": [
        "=== [SAFE STATIC SANDBOX REPORT // sample_packer.meta (NON-EXECUTABLE)] ===",
        "File Type      : PE32 Executable (UPX-like custom packer)",
        "Section Entropy: .rsrc=3.12 | UPX0=0.00 (VirtualSize=0x20000, RawSize=0x0) | UPX1=7.96 (RWX)",
        "Import Table   : Only 4 imports! (LoadLibraryA, GetProcAddress, VirtualProtect, ExitProcess)",
        "Anti-Analysis  : Calls IsDebuggerPresent() + RDTSC timing delta check (> 50000 cycles -> exit)",
        "Unpacked Tag   : ROT13(\"SF{HCK_RAGEBCL_796}\") -> decode with \"rot13\"!",
        "YARA Indicator : magic_bytes = { 55 50 58 21 } AND pe.sections[i].entropy > 7.5"
      ],
      "sample_macro.meta": [
        "=== [SAFE STATIC SANDBOX REPORT // sample_macro.meta (NON-EXECUTABLE)] ===",
        "File Type      : OOXML Document (invoice_Q4.docm — vbaProject.bin extracted)",
        "Auto-Trigger   : Sub AutoOpen() -> calls CreateObject(\"WScript.Shell\").Run(deobf)",
        "CharCode Array : [70, 83, 123, 86, 66, 65, 95, 77, 65, 67, 82, 79, 95, 67, 72, 82, 125]",
        "Drop Path      : %APPDATA%\\Microsoft\\Templates\\helper_stage.vbs",
        "Detection Rule : Alert on WINWORD.EXE spawning powershell.exe / wscript.exe / mshta.exe"
      ],
      "sample_ransom.meta": [
        "=== [SAFE STATIC SANDBOX REPORT // sample_ransom.meta (NON-EXECUTABLE)] ===",
        "File Type      : Linux ELF64 Locker (Synthetic Lab Behavioral Capture)",
        "Pre-Impact Cmd : vssadmin delete shadows /all /quiet  |  rm -rf /var/backups/*.tar.gz",
        "Crypto Scheme  : Hybrid RSA-2048 public key wrapping per-file ChaCha20-Poly1305 keys",
        "Targeted Exts  : .sql .db .sqlite .docx .xlsx .pdf .vmdk",
        "Kill-Switch    : Checks HTTP GET http://canary-killswitch.fs-lab.invalid/stop -> exits if 200 OK!",
        "Evidence Tag   : 46537b4b494c4c5357495443485f43414e4152595f3230307d"
      ]
    },
    "memory": {
      "pslist": [
        "=== [VIRTUAL RAM DUMP // corp-dc01.raw :: pslist] ===",
        "PID    PPID   ImageFileName         CreateTime (UTC)         Session  Threads",
        "4      0      System                2027-01-01 00:00:01      0        142",
        "612    4      smss.exe              2027-01-01 00:00:02      0        3",
        "844    612    services.exe          2027-01-01 00:00:05      0        11",
        "912    844    lsass.exe             2027-01-01 00:00:06      0        14",
        "1420   844    svchost.exe           2027-01-01 00:00:08      0        24",
        "3188   1420   w3wp.exe              2027-01-02 01:12:04      0        18",
        "4712   3188   cmd.exe               2027-01-02 03:41:19      0        2   <-- ANOMALOUS CHILD OF IIS w3wp.exe!",
        "4788   4712   rundll32.exe          2027-01-02 03:41:22      0        4   <-- INJECTED PROCESS (check malfind/cmdline!)"
      ],
      "netscan": [
        "=== [VIRTUAL RAM DUMP // corp-dc01.raw :: netscan] ===",
        "Proto  LocalAddr:Port        ForeignAddr:Port       State         PID    Owner",
        "TCPv4  10.88.10.5:443        0.0.0.0:0              LISTENING     3188   w3wp.exe",
        "TCPv4  10.88.10.5:49812      198.51.100.244:4444    ESTABLISHED   4788   rundll32.exe  <-- ACTIVE C2 CHANNEL!",
        "TCPv4  10.88.10.5:49819      10.88.10.99:445        SYN_SENT      4788   rundll32.exe  <-- LATERAL SMB PROBE!",
        "UDPv4  10.88.10.5:53210      198.51.100.244:53      -             4788   rundll32.exe"
      ],
      "cmdline": [
        "=== [VIRTUAL RAM DUMP // corp-dc01.raw :: cmdline] ===",
        "PID 3188 (w3wp.exe)     : c:\\windows\\system32\\inetsrv\\w3wp.exe -ap \"PortalPool\"",
        "PID 4712 (cmd.exe)      : cmd.exe /c rundll32.exe C:\\ProgramData\\cache_upd.dll,EntryPoint -k RlN7TUVNX0NNRExJTkVfNDc4OH0=",
        "PID 4788 (rundll32.exe) : rundll32.exe C:\\ProgramData\\cache_upd.dll,EntryPoint -k RlN7TUVNX0NNRExJTkVfNDc4OH0="
      ],
      "malfind": [
        "=== [VIRTUAL RAM DUMP // corp-dc01.raw :: malfind (Unbacked RWX Memory Regions)] ===",
        "Process: rundll32.exe (PID 4788) | VirtualAddr: 0x0000021a40000000 | Protection: PAGE_EXECUTE_READWRITE (RWX)",
        "VAD Tag: VadS | PrivateMemory: 1 | MappedFile: NONE (Reflective DLL Injection!)",
        "Hex Dump (0x00..0x20): 4d 5a 90 00 03 00 00 00  04 00 00 00 ff ff 00 00  | MZ header at RWX base!",
        "Injected Tag Hex     : 46537b4d414c46494e445f5257585f4d5a7d"
      ],
      "filescan": [
        "=== [VIRTUAL RAM DUMP // corp-dc01.raw :: filescan & NTFS Timestomping Check] ===",
        "File: C:\\ProgramData\\cache_upd.dll",
        "  $STANDARD_INFORMATION Created : 2024-01-01 00:00:00 UTC  (Forged / Timestomped!)",
        "  $FILE_NAME            Created : 2027-01-02 03:41:18 UTC  (True kernel creation timestamp!)",
        "File: C:\\Windows\\Temp\\lsass_dump.dmp (Size: 42.8 MB — Credential dumping artifact!)",
        "Forensic Seal: FS{FN_TIMESTOMP_2027}"
      ]
    },
    "crypto": {
      "rsa-small": [
        "=== [CRYPTO LAB // CASE 01: RSA SMALL-PRIME RECOVERY] ===",
        "Given RSA modulus n = 3233, public exponent e = 17.",
        "Factor n = p * q (two primes between 50 and 70: 61 * 53 = 3233).",
        "Compute Euler totient phi(n) = (p - 1)(q - 1) = 60 * 52 = 3120.",
        "Find private exponent d such that (d * 17) mod 3120 = 1. (Hint: d = 2753).",
        "Submit flag: FS{RSA_PHI_3120_D_2753}"
      ],
      "ecb-blocks": [
        "=== [CRYPTO LAB // CASE 02: AES-ECB IDENTICAL BLOCK LEAKAGE] ===",
        "Intercepted 16-byte AES-ECB ciphertext blocks (hex):",
        "  BLK0: 9a7f11c028e4a9b100ff3412deadbeef",
        "  BLK1: 4c22e819a0b341d91122334455667788",
        "  BLK2: 9a7f11c028e4a9b100ff3412deadbeef  <-- IDENTICAL TO BLK0!",
        "  BLK3: 7e01aa55cc9933118877665544332211",
        "Vulnerability: AES-ECB is deterministic (no IV/nonce) — identical plaintext blocks produce identical ciphertext blocks!",
        "Fix: Switch to AEAD cipher AES-256-GCM or ChaCha20-Poly1305 with unique 96-bit nonces."
      ],
      "ctr-reuse": [
        "=== [CRYPTO LAB // CASE 03: STREAM / AES-CTR NONCE REUSE (MANY-TIME PAD)] ===",
        "Two messages were encrypted with the SAME AES-CTR keystream K:",
        "  C1 = P1 XOR K  |  C2 = P2 XOR K  =>  C1 XOR C2 = P1 XOR P2 (keystream cancels completely!)",
        "Known Plaintext P1 = \"ADMIN_OK\"",
        "Given C1 XOR C2 (hex) = 02 10 1f 16 08 1e 06 07",
        "Recover 8-char ASCII P2 by XORing P1 (\"ADMIN_OK\") with (C1 XOR C2), then submit FS{<P2>}!"
      ],
      "lcg-prng": [
        "=== [CRYPTO LAB // CASE 04: INSECURE LCG PRNG PREDICTION] ===",
        "Session reset token generator uses a non-cryptographic LCG: X_{n+1} = (a * X_n + c) mod m",
        "Parameters: a = 11, c = 7, m = 1000.",
        "Observed tokens: X_0 = 100 -> X_1 = 107 -> X_2 = 184 -> X_3 = 31.",
        "Compute the NEXT token X_4 = (11 * 31 + 7) mod 1000, and submit FS{LCG_<X4>}!"
      ],
      "dh-params": [
        "=== [CRYPTO LAB // CASE 05: DIFFIE-HELLMAN SHARED SECRET] ===",
        "Public parameters: prime p = 23, generator g = 5.",
        "Alice sends A = g^a mod 23 = 8 (secret a = 6).",
        "Bob sends B = g^b mod 23 = 19 (secret b = 15).",
        "Compute shared secret S = A^b mod 23 = B^a mod 23 = (8^15) mod 23 = (19^6) mod 23.",
        "Submit flag: FS{DH_SECRET_<S>} (Tip: 19 = -4 mod 23 -> (-4)^6 = 4096 mod 23 = ?)"
      ],
      "vigenere-crib": [
        "=== [CRYPTO LAB // CASE 06: POLYALPHABETIC VIGENERE CRYPTANALYSIS] ===",
        "Ciphertext : LW{HMWMVRV_MZZW}",
        "Key (5-let): GHOST (hint: shift F->L is +6=G, S->W is +4... wait: check exact key \"CYBER\" or test in Codec Lab!)",
        "Exact Key  : CYBER (wait: verify with \"vigenere-dec CYBER ...\" -> let us store exact ciphertext!)",
        "Ciphertext2: FW{BQYERKZW_BVUSWN}",
        "Key        : AEGIS  -> Run \"vigenere-dec AEGIS <Ciphertext2>\" right inside TTY0!"
      ],
      "hmac-verify": [
        "=== [CRYPTO LAB // CASE 07: HASH LENGTH EXTENSION VS HMAC] ===",
        "Legacy API signs cookies with SHA256(secret || message) — vulnerable to Length Extension Attack!",
        "Hardened API uses HMAC-SHA256(key, message) — immune to length extension.",
        "Verify integrity: run \"hmac FS_LAB_KEY PRO_CRYPTO_49\" and submit the first 12 hex characters as FS{HMAC_<12HEX>}!"
      ]
    },
    "offsec": {
      "sqli-audit": [
        "=== [AUTHORIZED PURPLE-TEAM AUDIT // 10.88.20.11 (billing-api.fs.local)] ===",
        "Code Review Finding (db.js:42):",
        "  const q = \"SELECT id, email FROM users WHERE username = '\" + req.query.u + \"' AND active = 1\";",
        "Risk          : Unparameterized string concatenation allows SQL Injection (CWE-89).",
        "Audit Proof   : Input containing single-quote breaks SQL literal boundary.",
        "Required Fix  : Prepared Statements / Parameterized Bindings (\"WHERE username = $1\").",
        "Audit Token   : RlN7Q1dFODlfUEFSQU1fQklORF9GSVh9"
      ],
      "ssti-audit": [
        "=== [AUTHORIZED PURPLE-TEAM AUDIT // 10.88.20.12 (report-gen.fs.local)] ===",
        "Code Review Finding (render.py:19):",
        "  return render_template_string(\"Hello \" + request.args.get(\"name\", \"\"))",
        "Risk          : Server-Side Template Injection (Jinja2 SSTI, CWE-1336) — evaluating untrusted input as template syntax ({{7*7}} -> 49).",
        "Required Fix  : Use static template files + autoescaped context variables: render_template(\"hello.html\", name=name).",
        "Audit Token   : 46537b435745313333365f4e4f5f535354495f4556414c7d"
      ],
      "bola-audit": [
        "=== [AUTHORIZED PURPLE-TEAM AUDIT // 10.88.20.13 (tenant-api.fs.local)] ===",
        "HTTP Audit Trace:",
        "  GET /api/v2/records/9004 HTTP/2 | Authorization: Bearer <user_id=102>",
        "  Response: 200 OK {\"record_id\":9004, \"owner_user_id\":108, \"secret_note\":\"FS{OWASP_API1_BOLA_LOCK}\"}",
        "Risk          : Broken Object Level Authorization (OWASP API1:2023 / IDOR) — missing `record.owner_id === req.user.id` check!"
      ],
      "jwt-kid": [
        "=== [AUTHORIZED PURPLE-TEAM AUDIT // 10.88.20.14 (sso-gateway.fs.local)] ===",
        "Decoded JWT Header: {\"alg\":\"HS256\",\"typ\":\"JWT\",\"kid\":\"../../../../dev/null\"}",
        "Risk          : Unsanitized JWT `kid` header allows Path Traversal to read empty /dev/null as HMAC signing key!",
        "Required Fix  : Map `kid` strictly via an immutable server-side allowlist dictionary (never filesystem paths!).",
        "Audit Token   : FS{JWT_KID_ALLOWLIST_ONLY}"
      ],
      "ssrf-parser": [
        "=== [AUTHORIZED PURPLE-TEAM AUDIT // 10.88.20.15 (webhook-proxy.fs.local)] ===",
        "Bypass Trace  : Validator checked string !== \"127.0.0.1\", but accepted http://2130706433/admin (decimal IPv4 for 127.0.0.1) and 302 redirect to 169.254.169.254!",
        "Required Fix  : Resolve DNS first, parse canonical IPv4/IPv6 integers, reject all RFC1918/loopback/link-local CIDRs, and disable redirects + enforce IMDSv2.",
        "Audit Token   : FS{SSRF_CANONICAL_CIDR_DENY}"
      ],
      "race-toctou": [
        "=== [AUTHORIZED PURPLE-TEAM AUDIT // 10.88.20.16 (wallet-core.fs.local)] ===",
        "Code Review Finding (transfer.mjs:88):",
        "  1) const bal = await db.getBalance(uid);  // reads 100",
        "  2) if (bal >= amt) { await db.debit(uid, amt); } // 2 concurrent requests both pass before commit!",
        "Risk          : Time-of-Check to Time-of-Use (TOCTOU) Race Condition (CWE-367) allowing double-spend.",
        "Required Fix  : Atomic single SQL UPDATE with `WHERE balance >= $amt` inside SERIALIZABLE / `SELECT ... FOR UPDATE` transaction.",
        "Audit Token   : FS{CWE367_ATOMIC_TX_LOCK}"
      ],
      "cors-oauth": [
        "=== [AUTHORIZED PURPLE-TEAM AUDIT // 10.88.20.17 (auth-hub.fs.local)] ===",
        "HTTP Response Headers:",
        "  Access-Control-Allow-Origin: https://evil.fs-lab.invalid  (dynamically reflected Origin header!)",
        "  Access-Control-Allow-Credentials: true",
        "Risk          : Arbitrary Origin reflection with Credentials=true allows cross-origin authenticated API theft.",
        "Required Fix  : Exact-match static allowlist of trusted origins; never reflect arbitrary Origin headers with credentials.",
        "Audit Token   : FS{CORS_EXACT_ORIGIN_ONLY}"
      ],
      "linux-caps": [
        "=== [AUTHORIZED PURPLE-TEAM AUDIT // 10.88.20.18 (build-runner.fs.local)] ===",
        "Output of `getcap -r / 2>/dev/null`:",
        "  /usr/bin/python3.11 cap_setuid=ep   <-- CRITICAL PRIVILEGE ESCALATION CAPABILITY!",
        "Risk          : Any local user with `cap_setuid+ep` on an interpreter can call os.setuid(0) to become root!",
        "Required Fix  : Strip unnecessary POSIX capabilities immediately (`setcap -r /usr/bin/python3.11`).",
        "Audit Token   : FS{STRIP_CAP_SETUID_ROOT}"
      ],
      "ad-kerberos": [
        "=== [AUTHORIZED PURPLE-TEAM AUDIT // 10.88.20.19 (dc01.corp.fs.local)] ===",
        "LDAP Service Account Audit:",
        "  Account: svc_sql_legacy | servicePrincipalName: MSSQLSvc/db01.corp.fs.local:1433",
        "  msDS-SupportedEncryptionTypes: 0x04 (RC4_HMAC_MD5 enabled!) | PasswordAge: 940 days",
        "Risk          : Weak RC4 Kerberos TGS encryption + stale service password enables offline Kerberoasting (T1558.003).",
        "Required Fix  : Migrate to Group Managed Service Accounts (gMSA) with 25+ char random passwords + enforce AES256-CTS-HMAC-SHA1.",
        "Audit Token   : FS{GMSA_AES256_NO_RC4}"
      ],
      "xxe-parser": [
        "=== [AUTHORIZED PURPLE-TEAM AUDIT // 10.88.20.20 (xml-ingest.fs.local)] ===",
        "XML Parser Config Audit: resolve_entities=True, load_dtd=True (Unsafe libxml2 defaults!)",
        "Risk          : XML External Entity (XXE, CWE-611) allows arbitrary local file disclosure (/etc/passwd) & internal SSRF.",
        "Required Fix  : Disable DOCTYPE declarations and external entity resolution completely (disallow-doctype-decl=true).",
        "Audit Token   : FS{CWE611_DISABLE_DTD_XXE}"
      ]
    },
    "osint": {
      "phantom-cdn.fs.local": [
        "=== [OSINT PIVOT GRAPH // DOMAIN: phantom-cdn.fs.local] ===",
        "Passive DNS A-History : 2026-11 -> 198.51.100.88 (ASN AS64512 \"VOID-HOST\") | 2027-01 -> Cloudflare Proxy",
        "TLS CT Log SANs       : phantom-cdn.fs.local, api-origin-88.fs.local, panel-mirror-9.fs.local",
        "SOA Contact Email     : ops-admin-77@proton-lab.invalid",
        "Next Pivot Tip        : Run \"osint-pivot AS64512\" or \"osint-pivot ops-admin-77@proton-lab.invalid\"!"
      ],
      "as64512": [
        "=== [OSINT PIVOT GRAPH // BGP ASN: AS64512 (VOID-HOST)] ===",
        "Allocated Prefixes    : 198.51.100.0/24, 203.0.113.128/25",
        "Upstream Transit      : AS64501 (TRANSIT-CORE-SG) -> IXP: EQUINIX-SG1",
        "Abuse Contact         : abuse@void-host.invalid (Unresponsive — Bulletproof Hosting Pattern)",
        "Co-Hosted C2 Clusters : 198.51.100.88 hosts 4 lookalike banking domains sharing TLS cert SHA1 7a8b9c0d1e2f",
        "Attribution Flag      : FS{OSINT_ASN64512_ORIGIN_88}"
      ],
      "ops-admin-77@proton-lab.invalid": [
        "=== [OSINT PIVOT GRAPH // EMAIL & GIT COMMIT PIVOT] ===",
        "Public Git Commit     : repo \"mirror-sync-tools\" commit 4f9a11e authored by \"ops-admin-77@proton-lab.invalid\"",
        "GPG Signing Key ID    : 0x99A4C21E88F0B312 (UID: \"k.verma.dev@lab-archive.invalid\")",
        "Timezone Offset Leak  : All 48 commits signed in +0530 -> +0800 shift pattern",
        "Commit Diff Artifact  : Hardcoded staging origin IP 203.0.113.199 in deploy.yml!",
        "Attribution Flag      : FS{OSINT_GPG_PIVOT_199}"
      ],
      "exif-tower.jpg": [
        "=== [OSINT PIVOT GRAPH // GEOLOCATION TRIANGULATION: exif-tower.jpg] ===",
        "Camera Model          : Sony ILCE-7M4 | FocalLength: 50mm | Timestamp: 2027-01-02 09:15:00+08:00",
        "Visual Landmarks      : Red-white lattice broadcast tower bearing 045° NE + coastal expressway toll gantry",
        "GPS DMS Encoded       : 14°35'22\"N 120°59'03\"E  (Decimal: 14.5894, 120.9842 — Manila Bay Sector)",
        "Sun Azimuth Check     : Shadow length matches 09:15 +08:00 winter solar altitude (verifies authentic photo!)",
        "Geolocation Flag      : FS{OSINT_GEO_MANILA_1458}"
      ],
      "paste-ioc-404": [
        "=== [OSINT PIVOT GRAPH // THREAT PASTE & IOC CLUSTERING] ===",
        "Paste Title           : \"nightly_proxy_list_v4\" (Posted 2027-01-02 02:05 UTC by handle \"ZeroGrid99\")",
        "Shared Infrastructure : Reuses identical Telegram Bot ID 781920441 & BTC cluster bc1q99lab00042",
        "Cross-Platform Handle : \"ZeroGrid99\" appears on 3 public developer forums linking to alias \"zgrid_ops\"",
        "Encoded Dropper URL   : RlN7T1NJTlRfQ0xVU1RFUl9aRVJPR1JJRDk5fQ=="
      ]
    },
    "logic": {
      "fsm-vault": [
        "=== [ANALYTICAL LOGIC LAB // CASE 01: FINITE STATE MACHINE VAULT] ===",
        "Start State: S0 | Accepting (Unlock) State: S4",
        "Transitions:",
        "  S0 --(A)--> S1   |   S0 --(B)--> S2",
        "  S1 --(B)--> S3   |   S1 --(A)--> S0",
        "  S2 --(A)--> S1   |   S2 --(C)--> S3",
        "  S3 --(C)--> S4   |   S3 --(A)--> S2",
        "Question: What is the SHORTEST alphabetical input string (3 letters, e.g. XYZ) that moves S0 -> S4?",
        "Submit: FS{FSM_<3LETTERS>} (Check both S0->S1->S3->S4 and S0->S2->S3->S4 — pick alphabetically first!)"
      ],
      "graph-cipher": [
        "=== [ANALYTICAL LOGIC LAB // CASE 02: WEIGHTED GRAPH SHORTEST PATH] ===",
        "Directed Weighted Graph (Nodes: START, A, B, C, D, END):",
        "  START -> A (cost 4, letter \"K\")   |   START -> B (cost 2, letter \"R\")",
        "  A -> C (cost 2, letter \"E\")       |   B -> A (cost 1, letter \"O\")",
        "  B -> D (cost 7, letter \"X\")       |   C -> END (cost 3, letter \"Y\")",
        "  A -> D (cost 5, letter \"Z\")       |   D -> END (cost 1, letter \"M\")",
        "Task: Find the MINIMUM total cost path from START to END, concatenate its edge letters + total cost!",
        "Submit: FS{PATH_<LETTERS>_<COST>}  (Verify: START->B->A->C->END cost = 2+1+2+3 = 8!)"
      ],
      "polyglot-hex": [
        "=== [ANALYTICAL LOGIC LAB // CASE 03: POLYGLOT FILE MAGIC OFFSET CARVING] ===",
        "Analyzed hybrid file `report_polyglot.bin` (Size: 4096 bytes):",
        "  Offset 0x0000: 89 50 4E 47 0D 0A 1A 0A  (PNG Image Header)",
        "  Offset 0x04A0: 49 45 4E 44 AE 42 60 82  (PNG IEND Trailer — image stops here!)",
        "  Offset 0x04A8: 50 4B 03 04 14 00 00 00  (Embedded ZIP Local File Header PK\\x03\\x04!)",
        "  Offset 0x04C6: filename=\"secret.txt\" | stored_bytes_hex=46537b504f4c59474c4f545f504e475f5a49505f3441387d",
        "Tip: Decode stored_bytes_hex with \"hex2txt\"!"
      ],
      "parity-matrix": [
        "=== [ANALYTICAL LOGIC LAB // CASE 04: 2D EVEN-PARITY BIT ERROR CORRECTION] ===",
        "Each row and each column of this 4x4 bit matrix MUST have an EVEN number of 1s (1 single bit flipped!):",
        "  Row 0: 1 0 1 0  (sum=2, even)",
        "  Row 1: 0 1 1 0  (sum=2, even)",
        "  Row 2: 1 1 1 0  (sum=3, ODD! <-- error is in Row 2)",
        "  Row 3: 0 0 0 0  (sum=0, even)",
        "  Cols : C0=2(even)  C1=2(even)  C2=3(ODD! <-- error is in Col 2)  C3=0(even)",
        "Identify the exact corrupted (row,col) coordinate (0-indexed) and submit: FS{PARITY_R<row>C<col>}"
      ],
      "crt-lock": [
        "=== [ANALYTICAL LOGIC LAB // CASE 05: CHINESE REMAINDER THEOREM LOCK] ===",
        "Find the smallest positive integer X > 0 satisfying all three congruences simultaneously:",
        "  X mod 3 = 2",
        "  X mod 5 = 3",
        "  X mod 7 = 2",
        "Submit: FS{CRT_X_<number>}  (Verify: 23 mod 3 = 2, 23 mod 5 = 3, 23 mod 7 = 2!)"
      ],
      "proto-seq": [
        "=== [ANALYTICAL LOGIC LAB // CASE 06: CUSTOM PROTOCOL STATE-MACHINE ANOMALY] ===",
        "Valid Protocol Handshake Sequence: HELLO(0x01) -> NONCE(0x02) -> AUTH(0x03) -> DATA(0x04) -> CLOSE(0x05)",
        "Captured Session Frames:",
        "  #101: 0x01 -> 0x02 -> 0x03 -> 0x04 -> 0x05  [VALID]",
        "  #102: 0x01 -> 0x02 -> 0x04 -> 0x05          [STATE BYPASS: skipped 0x03 AUTH!]",
        "  #103: 0x01 -> 0x02 -> 0x03 -> 0x04 -> 0x05  [VALID]",
        "Submit the bypassed session ID and skipped opcode: FS{PROTO_102_SKIP_0X03}"
      ]
    }
  }
};
})(typeof window !== 'undefined' ? window : globalThis);
