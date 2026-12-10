const { createCodingProblem } = require('../builder-utils');

const primeCodingQuestions = [
  createCodingProblem({
    uid: 'coding-longest-k-distinct',
    topic: 'sliding-window',
    subtopic: 'Longest Substring with At Most K Distinct Characters',
    difficulty: 'advanced',
    title: 'Longest Substring with At Most K Distinct Characters',
    statement: 'Given a string S and an integer K, determine the length of the longest substring that contains at most K distinct characters.',
    constraints: [
      '1 ≤ S.length ≤ 10^5',
      '0 ≤ K ≤ 50',
      'S consists of lowercase English letters.'
    ],
    inputFormat: 'A single string S followed by an integer K separated by whitespace.',
    outputFormat: 'Print a single integer: the maximum length of such a substring.',
    examples: [
      {
        input: 'eceba 2',
        output: '3',
        explanation: 'The substring "ece" has length 3 and contains 2 distinct characters (\'e\' and \'c\').'
      },
      {
        input: 'aa 1',
        output: '2',
        explanation: 'The entire string "aa" contains only 1 distinct character.'
      }
    ],
    hints: [
      'Maintain a frequency map of characters in the current sliding window [left, right].',
      'When the map size exceeds K, increment the left pointer while decrementing character counts until map size <= K.'
    ],
    edgeCases: [
      'K = 0 returns 0.',
      'K greater than the number of unique characters in S returns S.length().'
    ],
    complexity: 'Time O(N) where N is string length, Space O(K) for hash map of unique characters.',
    javaSolution: `import java.util.*;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    if (!sc.hasNext()) { System.out.println(0); return; }
    String s = sc.next();
    if (!sc.hasNextInt()) { System.out.println(0); return; }
    int k = sc.nextInt();
    if (k == 0 || s.length() == 0) { System.out.println(0); return; }
    Map<Character, Integer> map = new HashMap<>();
    int left = 0, maxLen = 0;
    for (int right = 0; right < s.length(); right++) {
      char c = s.charAt(right);
      map.put(c, map.getOrDefault(c, 0) + 1);
      while (map.size() > k) {
        char leftChar = s.charAt(left);
        map.put(leftChar, map.get(leftChar) - 1);
        if (map.get(leftChar) == 0) map.remove(leftChar);
        left++;
      }
      maxLen = Math.max(maxLen, right - left + 1);
    }
    System.out.println(maxLen);
  }
}
`,
    pythonSolution: `import sys

def main():
    input_data = sys.stdin.read().split()
    if len(input_data) < 2:
        print(0)
        return
    s = input_data[0]
    k = int(input_data[1])
    if k == 0 or len(s) == 0:
        print(0)
        return
    left = 0
    max_len = 0
    counts = {}
    for right, c in enumerate(s):
        counts[c] = counts.get(c, 0) + 1
        while len(counts) > k:
            lc = s[left]
            counts[lc] -= 1
            if counts[lc] == 0:
                del counts[lc]
            left += 1
        max_len = max(max_len, right - left + 1)
    print(max_len)

if __name__ == '__main__':
    main()
`,
    testCases: [
      { input: 'eceba 2', output: '3', hidden: false },
      { input: 'aa 1', output: '2', hidden: false },
      { input: 'abcdef 3', output: '3', hidden: true },
      { input: 'aaaaa 2', output: '5', hidden: true },
      { input: 'abc 0', output: '0', hidden: true }
    ]
  }),
  createCodingProblem({
    uid: 'coding-min-platforms',
    topic: 'greedy',
    subtopic: 'Minimum Railway Platforms',
    difficulty: 'advanced',
    title: 'Minimum Platforms for Railway Station',
    statement: 'Given arrival and departure times of all trains that reach a railway station, calculate the minimum number of platforms required so that no train is kept waiting.',
    constraints: [
      '1 ≤ N ≤ 50000',
      '0000 ≤ Arrival[i] ≤ Departure[i] ≤ 2359'
    ],
    inputFormat: 'An integer N on line 1, followed by N space-separated arrival times on line 2, and N space-separated departure times on line 3.',
    outputFormat: 'A single integer indicating the minimum number of platforms needed.',
    examples: [
      {
        input: '6\\n900 940 950 1100 1500 1800\\n910 1200 1120 1130 1900 2000',
        output: '3',
        explanation: 'At time 950, three trains overlap (arrived at 900, 940, and 950), requiring 3 platforms.'
      }
    ],
    hints: [
      'Sort both arrival and departure arrays independently in ascending order.',
      'Use a two-pointer approach to track active trains on platforms.'
    ],
    edgeCases: [
      'N = 1 returns 1 platform.',
      'All trains arrive simultaneously.'
    ],
    complexity: 'Time O(N log N) for sorting, Space O(1) auxiliary.',
    javaSolution: `import java.util.*;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    if (!sc.hasNextInt()) return;
    int n = sc.nextInt();
    int[] arr = new int[n];
    for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
    int[] dep = new int[n];
    for (int i = 0; i < n; i++) dep[i] = sc.nextInt();
    Arrays.sort(arr);
    Arrays.sort(dep);
    int plat = 0, maxPlat = 0;
    int i = 0, j = 0;
    while (i < n && j < n) {
      if (arr[i] <= dep[j]) {
        plat++;
        maxPlat = Math.max(maxPlat, plat);
        i++;
      } else {
        plat--;
        j++;
      }
    }
    System.out.println(maxPlat);
  }
}
`,
    pythonSolution: `import sys

def main():
    tokens = sys.stdin.read().split()
    if not tokens:
        return
    n = int(tokens[0])
    arr = [int(x) for x in tokens[1:n+1]]
    dep = [int(x) for x in tokens[n+1:2*n+1]]
    arr.sort()
    dep.sort()
    plat = 0
    max_plat = 0
    i, j = 0, 0
    while i < n and j < n:
        if arr[i] <= dep[j]:
            plat += 1
            max_plat = max(max_plat, plat)
            i += 1
        else:
            plat -= 1
            j += 1
    print(max_plat)

if __name__ == '__main__':
    main()
`,
    testCases: [
      { input: '6\n900 940 950 1100 1500 1800\n910 1200 1120 1130 1900 2000', output: '3', hidden: false },
      { input: '3\n900 1100 1235\n1000 1200 1240', output: '1', hidden: false },
      { input: '4\n100 200 300 400\n500 600 700 800', output: '4', hidden: true },
      { input: '1\n1000\n1100', output: '1', hidden: true }
    ]
  }),
  createCodingProblem({
    uid: 'coding-longest-increasing-subsequence',
    topic: 'dynamic-programming',
    subtopic: 'Longest Increasing Subsequence via Patience Sorting',
    difficulty: 'advanced',
    title: 'Longest Increasing Subsequence',
    statement: 'Given an array of integers, find the length of the longest strictly increasing subsequence in O(N log N) time.',
    constraints: [
      '1 ≤ N ≤ 10^5',
      '-10^5 ≤ A[i] ≤ 10^5'
    ],
    inputFormat: 'An integer N on line 1, followed by N integers on line 2.',
    outputFormat: 'Print a single integer: the length of the longest strictly increasing subsequence.',
    examples: [
      {
        input: '8\\n10 9 2 5 3 7 101 18',
        output: '4',
        explanation: 'The longest increasing subsequence is [2, 3, 7, 101] or [2, 5, 7, 101] of length 4.'
      }
    ],
    hints: [
      'Maintain an array `tails` where `tails[i]` stores the smallest tail of all increasing subsequences of length `i+1`.',
      'Use binary search (Collections.binarySearch or bisect_left) to find the insertion point for each number.'
    ],
    edgeCases: [
      'All elements identical returns 1.',
      'Array already strictly sorted returns N.'
    ],
    complexity: 'Time O(N log N), Space O(N).',
    javaSolution: `import java.util.*;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    if (!sc.hasNextInt()) return;
    int n = sc.nextInt();
    int[] a = new int[n];
    for (int i = 0; i < n; i++) a[i] = sc.nextInt();
    List<Integer> tails = new ArrayList<>();
    for (int x : a) {
      int idx = Collections.binarySearch(tails, x);
      if (idx < 0) idx = -(idx + 1);
      if (idx == tails.size()) tails.add(x);
      else tails.set(idx, x);
    }
    System.out.println(tails.size());
  }
}
`,
    pythonSolution: `import sys
import bisect

def main():
    tokens = sys.stdin.read().split()
    if not tokens:
        return
    n = int(tokens[0])
    nums = [int(x) for x in tokens[1:n+1]]
    tails = []
    for x in nums:
        idx = bisect.bisect_left(tails, x)
        if idx == len(tails):
            tails.append(x)
        else:
            tails[idx] = x
    print(len(tails))

if __name__ == '__main__':
    main()
`,
    testCases: [
      { input: '8\n10 9 2 5 3 7 101 18', output: '4', hidden: false },
      { input: '6\n0 1 0 3 2 3', output: '4', hidden: false },
      { input: '5\n7 7 7 7 7', output: '1', hidden: true },
      { input: '1\n42', output: '1', hidden: true }
    ]
  }),
  createCodingProblem({
    uid: 'coding-subarray-zero-sum',
    topic: 'hashing',
    subtopic: 'Subarray with Zero Sum',
    difficulty: 'advanced',
    title: 'Subarray with Zero Sum',
    statement: 'Given an array of integers, determine whether there exists a non-empty subarray whose elements sum to zero.',
    constraints: [
      '1 ≤ N ≤ 10^5',
      '-10^6 ≤ A[i] ≤ 10^6'
    ],
    inputFormat: 'An integer N on line 1, followed by N integers on line 2.',
    outputFormat: 'Print "YES" if such a subarray exists, otherwise "NO".',
    examples: [
      {
        input: '5\\n4 2 -3 1 6',
        output: 'YES',
        explanation: 'Subarray [2, -3, 1] sums to 0.'
      }
    ],
    hints: [
      'Compute prefix sums while scanning the array.',
      'If a prefix sum repeats or equals 0, a subarray with sum 0 exists.'
    ],
    edgeCases: [
      'Single zero in array immediately yields YES.',
      'No subarray sums to zero yields NO.'
    ],
    complexity: 'Time O(N), Space O(N) using a hash set.',
    javaSolution: `import java.util.*;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    if (!sc.hasNextInt()) return;
    int n = sc.nextInt();
    Set<Long> set = new HashSet<>();
    set.add(0L);
    long sum = 0;
    boolean found = false;
    for (int i = 0; i < n; i++) {
      long x = sc.nextLong();
      sum += x;
      if (set.contains(sum)) {
        found = true;
      }
      set.add(sum);
    }
    System.out.println(found ? "YES" : "NO");
  }
}
`,
    pythonSolution: `import sys

def main():
    tokens = sys.stdin.read().split()
    if not tokens:
        return
    n = int(tokens[0])
    nums = [int(x) for x in tokens[1:n+1]]
    seen = {0}
    current_sum = 0
    found = False
    for x in nums:
        current_sum += x
        if current_sum in seen:
            found = True
            break
        seen.add(current_sum)
    print("YES" if found else "NO")

if __name__ == '__main__':
    main()
`,
    testCases: [
      { input: '5\n4 2 -3 1 6', output: 'YES', hidden: false },
      { input: '5\n4 2 0 1 6', output: 'YES', hidden: false },
      { input: '3\n1 2 3', output: 'NO', hidden: true },
      { input: '4\n-1 1 -2 2', output: 'YES', hidden: true }
    ]
  })
];

module.exports = primeCodingQuestions;
