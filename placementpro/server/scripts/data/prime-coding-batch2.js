const { createCodingProblem } = require('../builder-utils');

const codingQuestions = [
  createCodingProblem({
    uid: 'coding-trapping-rain-water',
    topic: 'two-pointers',
    subtopic: 'Trapping Rain Water',
    difficulty: 'advanced',
    title: 'Trapping Rain Water',
    statement: 'Given an array of non-negative integers representing elevation map heights where the width of each bar is 1, compute how much water it can trap after raining.',
    constraints: [
      '1 <= n <= 10^5',
      '0 <= height[i] <= 10^4'
    ],
    inputFormat: 'First line contains integer n, followed by n space-separated integers representing the bar heights.',
    outputFormat: 'Print a single integer: total units of trapped rain water.',
    examples: [
      {
        input: '12\n0 1 0 2 1 0 1 3 2 1 2 1',
        output: '6',
        explanation: 'The elevation map traps 6 units of water between the peaks.'
      },
      {
        input: '6\n4 2 0 3 2 5',
        output: '9',
        explanation: 'Water is trapped between bars 4 and 5, totaling 9 units.'
      }
    ],
    hints: [
      'Water trapped above any index i is determined by min(maxLeft, maxRight) - height[i].',
      'Instead of precomputing left and right max arrays with O(n) space, use two pointers from left and right moving inwards.'
    ],
    edgeCases: [
      'Array length less than 3 cannot trap any water (output 0).',
      'Monotonically increasing or decreasing heights trap 0 water.'
    ],
    complexity: 'Time O(N), Space O(1) using two-pointer approach.',
    javaSolution: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) {
            System.out.println(0);
            return;
        }
        int n = sc.nextInt();
        if (n < 3) {
            System.out.println(0);
            return;
        }
        int[] h = new int[n];
        for (int i = 0; i < n; i++) {
            h[i] = sc.nextInt();
        }
        int left = 0, right = n - 1;
        int maxL = 0, maxR = 0;
        long total = 0;
        while (left < right) {
            if (h[left] <= h[right]) {
                if (h[left] >= maxL) {
                    maxL = h[left];
                } else {
                    total += maxL - h[left];
                }
                left++;
            } else {
                if (h[right] >= maxR) {
                    maxR = h[right];
                } else {
                    total += maxR - h[right];
                }
                right--;
            }
        }
        System.out.println(total);
    }
}
`,
    pythonSolution: `import sys

def main():
    tokens = sys.stdin.read().split()
    if not tokens:
        print(0)
        return
    n = int(tokens[0])
    if n < 3:
        print(0)
        return
    h = [int(x) for x in tokens[1:n+1]]
    left, right = 0, n - 1
    maxL, maxR = 0, 0
    total = 0
    while left < right:
        if h[left] <= h[right]:
            if h[left] >= maxL:
                maxL = h[left];
            else:
                total += maxL - h[left];
            left += 1;
        else:
            if h[right] >= maxR:
                maxR = h[right];
            else:
                total += maxR - h[right];
            right -= 1;
    print(total)

if __name__ == '__main__':
    main()
`,
    testCases: [
      {
        input: '12\n0 1 0 2 1 0 1 3 2 1 2 1',
        output: '6',
        hidden: false
      },
      {
        input: '6\n4 2 0 3 2 5',
        output: '9',
        hidden: false
      },
      {
        input: '2\n2 1',
        output: '0',
        hidden: true
      },
      {
        input: '5\n1 2 3 4 5',
        output: '0',
        hidden: true
      },
      {
        input: '5\n5 4 1 2 5',
        output: '8',
        hidden: true
      }
    ]
  }),
  createCodingProblem({
    uid: 'coding-coin-change-min',
    topic: 'dynamic-programming',
    subtopic: 'Coin Change Minimum Coins',
    difficulty: 'advanced',
    title: 'Coin Change - Minimum Coins',
    statement: 'Given an array of distinct coin denominations and an integer target amount, compute the fewest number of coins needed to make up that amount. If that amount cannot be made up by any combination of the coins, print -1.',
    constraints: [
      '1 <= coins.length <= 12',
      '1 <= coins[i] <= 10^4',
      '0 <= amount <= 10^4'
    ],
    inputFormat: 'First line contains integer n (number of coins) and integer amount. Second line contains n space-separated integers.',
    outputFormat: 'Print a single integer: minimum coins needed, or -1.',
    examples: [
      {
        input: '3 11\n1 2 5',
        output: '3',
        explanation: '11 = 5 + 5 + 1 (3 coins total).'
      },
      {
        input: '1 3\n2',
        output: '-1',
        explanation: 'Cannot form amount 3 using only coin 2.'
      }
    ],
    hints: [
      'Define dp[i] as the minimum coins needed to make amount i.',
      'Base case: dp[0] = 0, all other dp values initialized to infinity.',
      'Transition: for each coin c, dp[i] = min(dp[i], dp[i - c] + 1).'
    ],
    edgeCases: [
      'Amount 0 requires 0 coins.',
      'If minimum coin value > amount, return -1.'
    ],
    complexity: 'Time O(Amount × N), Space O(Amount).',
    javaSolution: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) {
            System.out.println(-1);
            return;
        }
        int n = sc.nextInt();
        int amount = sc.nextInt();
        int[] coins = new int[n];
        for (int i = 0; i < n; i++) {
            coins[i] = sc.nextInt();
        }
        if (amount == 0) {
            System.out.println(0);
            return;
        }
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, amount + 1);
        dp[0] = 0;
        for (int i = 1; i <= amount; i++) {
            for (int c : coins) {
                if (i >= c) {
                    dp[i] = Math.min(dp[i], dp[i - c] + 1);
                }
            }
        }
        System.out.println(dp[amount] > amount ? -1 : dp[amount]);
    }
}
`,
    pythonSolution: `import sys

def main():
    tokens = sys.stdin.read().split()
    if not tokens:
        print(-1)
        return
    n = int(tokens[0])
    amount = int(tokens[1])
    coins = [int(x) for x in tokens[2:2+n]]
    if amount == 0:
        print(0)
        return
    dp = [amount + 1] * (amount + 1)
    dp[0] = 0
    for i in range(1, amount + 1):
        for c in coins:
            if i >= c:
                dp[i] = min(dp[i], dp[i - c] + 1)
    print(-1 if dp[amount] > amount else dp[amount])

if __name__ == '__main__':
    main()
`,
    testCases: [
      {
        input: '3 11\n1 2 5',
        output: '3',
        hidden: false
      },
      {
        input: '1 3\n2',
        output: '-1',
        hidden: false
      },
      {
        input: '1 0\n1',
        output: '0',
        hidden: true
      },
      {
        input: '4 6249\n186 419 83 408',
        output: '20',
        hidden: true
      },
      {
        input: '2 7\n2 4',
        output: '-1',
        hidden: true
      }
    ]
  }),
  createCodingProblem({
    uid: 'coding-kth-largest-element',
    topic: 'heaps',
    subtopic: 'Kth Largest Element in an Array',
    difficulty: 'advanced',
    title: 'Kth Largest Element in an Array',
    statement: 'Given an integer array nums and an integer k, return the kth largest element in the array. Note that it is the kth largest element in sorted order, not the kth distinct element.',
    constraints: [
      '1 <= k <= nums.length <= 10^5',
      '-10^4 <= nums[i] <= 10^4'
    ],
    inputFormat: 'First line contains integer n and integer k. Second line contains n space-separated integers.',
    outputFormat: 'Print a single integer: the kth largest value.',
    examples: [
      {
        input: '6 2\n3 2 1 5 6 4',
        output: '5',
        explanation: 'Sorted order descending: [6, 5, 4, 3, 2, 1]. The 2nd largest is 5.'
      },
      {
        input: '9 4\n3 2 3 1 2 4 5 5 6',
        output: '4',
        explanation: 'Sorted descending: [6, 5, 5, 4, 4, 3, 3, 2, 1]. The 4th largest is 4.'
      }
    ],
    hints: [
      'Maintain a min-heap of size k.',
      'Whenever heap size exceeds k, poll the smallest element. At the end, heap top is the kth largest.'
    ],
    edgeCases: [
      'k = 1 returns the maximum element.',
      'k = n returns the minimum element.'
    ],
    complexity: 'Time O(N log K), Space O(K) using min-heap.',
    javaSolution: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int k = sc.nextInt();
        PriorityQueue<Integer> pq = new PriorityQueue<>(k);
        for (int i = 0; i < n; i++) {
            int num = sc.nextInt();
            pq.offer(num);
            if (pq.size() > k) {
                pq.poll();
            }
        }
        System.out.println(pq.peek());
    }
}
`,
    pythonSolution: `import sys
import heapq

def main():
    tokens = sys.stdin.read().split()
    if not tokens:
        return
    n = int(tokens[0])
    k = int(tokens[1])
    nums = [int(x) for x in tokens[2:2+n]]
    heap = []
    for num in nums:
        heapq.heappush(heap, num)
        if len(heap) > k:
            heapq.heappop(heap)
    print(heap[0])

if __name__ == '__main__':
    main()
`,
    testCases: [
      {
        input: '6 2\n3 2 1 5 6 4',
        output: '5',
        hidden: false
      },
      {
        input: '9 4\n3 2 3 1 2 4 5 5 6',
        output: '4',
        hidden: false
      },
      {
        input: '1 1\n42',
        output: '42',
        hidden: true
      },
      {
        input: '5 5\n10 20 30 40 50',
        output: '10',
        hidden: true
      },
      {
        input: '4 1\n-5 -2 -1 -9',
        output: '-1',
        hidden: true
      }
    ]
  }),
  createCodingProblem({
    uid: 'coding-course-schedule-cycle',
    topic: 'graphs',
    subtopic: 'Topological Sort / Cycle Detection',
    difficulty: 'advanced',
    title: 'Course Schedule Dependency Resolution',
    statement: 'There are total numCourses courses labeled 0 to numCourses - 1. You are given an array of prerequisites where each prerequisite pair [a, b] indicates that you must take course b before taking course a. Determine if it is possible for a student to finish all courses without cyclic dependencies.',
    constraints: [
      '1 <= numCourses <= 2000',
      '0 <= prerequisites.length <= 5000'
    ],
    inputFormat: 'First line contains integer numCourses and integer m (number of pairs). Following m lines each contain two integers: a and b (meaning b is prerequisite for a).',
    outputFormat: 'Print "true" if all courses can be finished, or "false" if there is a cycle.',
    examples: [
      {
        input: '2 1\n1 0',
        output: 'true',
        explanation: 'To take course 1 you must have finished 0. Feasible: take 0 then 1.'
      },
      {
        input: '2 2\n1 0\n0 1',
        output: 'false',
        explanation: 'Course 1 requires 0 and course 0 requires 1: circular dependency.'
      }
    ],
    hints: [
      'Model as a directed graph where directed edge b -> a represents dependency.',
      'Use Kahn\'s algorithm with in-degrees, or DFS three-color cycle detection.'
    ],
    edgeCases: [
      'No prerequisites (m = 0): always true.',
      'Self-dependency [a, a]: circular, returns false.'
    ],
    complexity: 'Time O(V + E), Space O(V + E) using Kahn\'s algorithm.',
    javaSolution: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int numCourses = sc.nextInt();
        int m = sc.nextInt();
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < numCourses; i++) {
            adj.add(new ArrayList<>());
        }
        int[] inDegree = new int[numCourses];
        for (int i = 0; i < m; i++) {
            int a = sc.nextInt();
            int b = sc.nextInt();
            if (a < numCourses && b < numCourses) {
                adj.get(b).add(a);
                inDegree[a]++;
            }
        }
        Queue<Integer> q = new LinkedList<>();
        for (int i = 0; i < numCourses; i++) {
            if (inDegree[i] == 0) {
                q.offer(i);
            }
        }
        int count = 0;
        while (!q.isEmpty()) {
            int curr = q.poll();
            count++;
            for (int neighbor : adj.get(curr)) {
                inDegree[neighbor]--;
                if (inDegree[neighbor] == 0) {
                    q.offer(neighbor);
                }
            }
        }
        System.out.println(count == numCourses ? "true" : "false");
    }
}
`,
    pythonSolution: `import sys
from collections import deque

def main():
    tokens = sys.stdin.read().split()
    if not tokens:
        return
    numCourses = int(tokens[0])
    m = int(tokens[1])
    adj = [[] for _ in range(numCourses)]
    inDegree = [0] * numCourses
    idx = 2
    for _ in range(m):
        a = int(tokens[idx])
        b = int(tokens[idx+1])
        idx += 2
        if a < numCourses and b < numCourses:
            adj[b].append(a)
            inDegree[a] += 1
    q = deque([i for i in range(numCourses) if inDegree[i] == 0])
    count = 0
    while q:
        curr = q.popleft()
        count += 1
        for neighbor in adj[curr]:
            inDegree[neighbor] -= 1
            if inDegree[neighbor] == 0:
                q.append(neighbor)
    print("true" if count == numCourses else "false")

if __name__ == '__main__':
    main()
`,
    testCases: [
      {
        input: '2 1\n1 0',
        output: 'true',
        hidden: false
      },
      {
        input: '2 2\n1 0\n0 1',
        output: 'false',
        hidden: false
      },
      {
        input: '3 0',
        output: 'true',
        hidden: true
      },
      {
        input: '4 4\n1 0\n2 0\n3 1\n3 2',
        output: 'true',
        hidden: true
      },
      {
        input: '3 3\n0 1\n1 2\n2 0',
        output: 'false',
        hidden: true
      }
    ]
  })
];

module.exports = codingQuestions;
